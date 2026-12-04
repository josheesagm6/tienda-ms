package com.tienda.catalogo.controller;

import com.tienda.catalogo.model.Categoria;
import com.tienda.catalogo.repository.CategoriaRepository;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/v1/categorias")
@Tag(name = "Categorías")
public class CategoriaController {
    private final CategoriaRepository categorias;

    public CategoriaController(CategoriaRepository categorias) { this.categorias = categorias; }

    @GetMapping
    public List<Categoria> listar() { return categorias.findAll(); }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Categoria crear(@RequestBody Categoria c) { return categorias.save(c); }
}
