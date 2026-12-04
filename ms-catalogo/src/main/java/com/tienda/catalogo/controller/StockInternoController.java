package com.tienda.catalogo.controller;

import com.tienda.catalogo.dto.ItemStock;
import com.tienda.catalogo.service.StockService;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

import java.util.List;

@RestController
@RequestMapping("/api/v1/internal/stock")
@Tag(name = "Interno", description = "Uso exclusivo entre microservicios")
public class StockInternoController {

    private final StockService stock;
    private final String claveInterna;

    public StockInternoController(StockService stock,
                                  @Value("${app.internal.key}") String claveInterna) {
        this.stock = stock;
        this.claveInterna = claveInterna;
    }

    @PostMapping("/descontar")
    public ResponseEntity<Void> descontar(
            @RequestHeader(value = "X-Internal-Key", required = false) String clave,
            @RequestBody List<ItemStock> items) {

        if (clave == null || !clave.equals(claveInterna)) {
            throw new ResponseStatusException(HttpStatus.FORBIDDEN, "Clave interna inválida");
        }
        stock.descontar(items);
        return ResponseEntity.ok().build();
    }
}
