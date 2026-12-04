package com.tienda.catalogo.dto;

import jakarta.validation.constraints.*;

public record ProductoRequest(
        @NotBlank(message = "El nombre es obligatorio") String nombre,
        @NotNull(message = "El precio es obligatorio") @Min(0) Integer precio,
        @Min(0) Integer precioOferta,
        @NotNull(message = "El stock es obligatorio") @Min(0) Integer stock,
        String talla,
        String imagenUrl,
        @NotNull(message = "La categoría es obligatoria") Long categoriaId
) {}
