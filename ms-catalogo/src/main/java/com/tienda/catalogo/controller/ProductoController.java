package com.tienda.catalogo.controller;

import com.tienda.catalogo.dto.ProductoRequest;
import com.tienda.catalogo.model.*;
import com.tienda.catalogo.repository.*;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;
import java.util.List;

@RestController
@RequestMapping("/api/v1/productos")
@Tag(name = "Productos")
public class ProductoController {
    private final ProductoRepository productos;
    private final CategoriaRepository categorias;

    public ProductoController(ProductoRepository productos, CategoriaRepository categorias) {
        this.productos = productos; this.categorias = categorias;
    }

    @GetMapping
    public List<Producto> listar() { return productos.findAll(); }

    @GetMapping("/{id}")
    public Producto obtener(@PathVariable Long id) {
        return productos.findById(id)
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.NOT_FOUND, "Producto no encontrado"));
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public Producto crear(@Valid @RequestBody ProductoRequest req) {
        return productos.save(aEntidad(new Producto(), req));
    }

    @PutMapping("/{id}")
    public Producto actualizar(@PathVariable Long id, @Valid @RequestBody ProductoRequest req) {
        return productos.save(aEntidad(obtener(id), req));
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void eliminar(@PathVariable Long id) {
        productos.delete(obtener(id));
    }

    private Producto aEntidad(Producto p, ProductoRequest r) {
        Categoria cat = categorias.findById(r.categoriaId())
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.BAD_REQUEST, "La categoría no existe"));
        p.setNombre(r.nombre()); p.setPrecio(r.precio()); p.setPrecioOferta(r.precioOferta()); p.setStock(r.stock());
        p.setTalla(r.talla()); p.setImagenUrl(r.imagenUrl()); p.setCategoria(cat);
        return p;
    }
}
