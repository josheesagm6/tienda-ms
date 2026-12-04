package com.tienda.catalogo.service;

import com.tienda.catalogo.dto.ItemStock;
import com.tienda.catalogo.model.Producto;
import com.tienda.catalogo.repository.ProductoRepository;
import org.springframework.http.HttpStatus;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@Service
public class StockService {

    private final ProductoRepository productos;

    public StockService(ProductoRepository productos) {
        this.productos = productos;
    }

    // Si una línea falla, la excepción revierte todos los descuentos anteriores
    @Transactional
    public void descontar(List<ItemStock> items) {
        for (ItemStock item : items) {
            Producto p = productos.findById(item.productoId())
                    .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND,
                            "Producto " + item.productoId() + " no existe"));

            if (p.getStock() < item.cantidad()) {
                throw new ResponseStatusException(HttpStatus.BAD_REQUEST,
                        "Stock insuficiente para " + p.getNombre());
            }
            p.setStock(p.getStock() - item.cantidad());
        }
    }
}
