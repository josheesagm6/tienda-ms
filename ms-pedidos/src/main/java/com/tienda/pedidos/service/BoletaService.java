package com.tienda.pedidos.service;

import com.tienda.pedidos.dto.CompraRequest;
import com.tienda.pedidos.dto.ItemCompra;
import com.tienda.pedidos.dto.ItemStock;
import com.tienda.pedidos.dto.ProductoCatalogo;
import com.tienda.pedidos.model.Boleta;
import com.tienda.pedidos.model.DetalleBoleta;
import com.tienda.pedidos.repository.BoletaRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.web.client.HttpClientErrorException;
import org.springframework.web.client.ResourceAccessException;
import org.springframework.web.client.RestClient;
import org.springframework.web.server.ResponseStatusException;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;

@Service
public class BoletaService {

    private final BoletaRepository boletas;
    private final RestClient catalogo;
    private final String claveInterna;

    public BoletaService(BoletaRepository boletas,
                         @Value("${app.catalogo.url}") String urlCatalogo,
                         @Value("${app.internal.key}") String claveInterna) {
        this.boletas = boletas;
        this.catalogo = RestClient.builder().baseUrl(urlCatalogo).build();
        this.claveInterna = claveInterna;
    }

    public Boleta comprar(String emailCliente, CompraRequest req) {
        if (!pasaLuhn(req.numeroTarjeta())) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Número de tarjeta inválido");
        }

        // Solo se guardan los últimos 4 dígitos. El CVV nunca se almacena.
        Boleta boleta = Boleta.builder()
                .emailCliente(emailCliente)
                .fecha(LocalDateTime.now())
                .total(0)
                .direccion(req.direccion())
                .ultimos4Tarjeta(req.numeroTarjeta().substring(12))
                .build();

        List<ItemStock> aDescontar = new ArrayList<>();
        int total = 0;

        for (ItemCompra item : req.items()) {
            ProductoCatalogo p = obtenerProducto(item.productoId());

            // El precio se toma del catálogo, nunca del cliente
            int subtotal = p.precio() * item.cantidad();
            total += subtotal;

            boleta.getDetalles().add(DetalleBoleta.builder()
                    .boleta(boleta)
                    .productoId(p.id())
                    .nombreProducto(p.nombre())
                    .cantidad(item.cantidad())
                    .precioUnitario(p.precio())
                    .subtotal(subtotal)
                    .build());

            aDescontar.add(new ItemStock(item.productoId(), item.cantidad()));
        }

        boleta.setTotal(total);

        // Si no hay stock, esto lanza error y la boleta no se guarda
        descontarStock(aDescontar);

        return boletas.save(boleta);
    }

    public List<Boleta> misBoletas(String emailCliente) {
        return boletas.findByEmailCliente(emailCliente);
    }

    public List<Boleta> todas() {
        return boletas.findAll();
    }

    private ProductoCatalogo obtenerProducto(Long productoId) {
        try {
            return catalogo.get()
                    .uri("/api/v1/productos/{id}", productoId)
                    .retrieve()
                    .body(ProductoCatalogo.class);
        } catch (HttpClientErrorException.NotFound e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "El producto " + productoId + " no existe");
        } catch (ResourceAccessException e) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "ms-catalogo no está disponible");
        }
    }

    private void descontarStock(List<ItemStock> items) {
        try {
            catalogo.post()
                    .uri("/api/v1/internal/stock/descontar")
                    .header("X-Internal-Key", claveInterna)
                    .body(items)
                    .retrieve()
                    .toBodilessEntity();
        } catch (HttpClientErrorException e) {
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                    "No hay stock suficiente para completar la compra");
        } catch (ResourceAccessException e) {
            throw new ResponseStatusException(HttpStatus.SERVICE_UNAVAILABLE,
                    "ms-catalogo no está disponible");
        }
    }

    // Algoritmo de Luhn: verifica que el número de tarjeta tenga un formato válido
    private boolean pasaLuhn(String numero) {
        int suma = 0;
        boolean doble = false;
        for (int i = numero.length() - 1; i >= 0; i--) {
            int d = numero.charAt(i) - '0';
            if (doble) {
                d *= 2;
                if (d > 9) d -= 9;
            }
            suma += d;
            doble = !doble;
        }
        return suma % 10 == 0;
    }
}
