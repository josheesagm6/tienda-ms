package com.tienda.pedidos.controller;

import com.tienda.pedidos.dto.CompraRequest;
import com.tienda.pedidos.model.Boleta;
import com.tienda.pedidos.service.BoletaService;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.Authentication;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Boletas", description = "Compras del carrito y consulta de boletas")
public class BoletaController {

    private final BoletaService service;

    public BoletaController(BoletaService service) {
        this.service = service;
    }

    // Cliente o admin: confirma la compra del carrito
    @PostMapping("/boletas")
    @ResponseStatus(HttpStatus.CREATED)
    public Boleta comprar(Authentication auth, @Valid @RequestBody CompraRequest req) {
        // auth.getName() devuelve el email que viene en el token JWT
        return service.comprar(auth.getName(), req);
    }

    // Cliente o admin: ve solo sus propias boletas
    @GetMapping("/boletas/mis-boletas")
    public List<Boleta> misBoletas(Authentication auth) {
        return service.misBoletas(auth.getName());
    }

    // Solo ADMIN (regla definida en SecurityConfig): ve todas las boletas
    @GetMapping("/admin/boletas")
    public List<Boleta> todas() {
        return service.todas();
    }
}
