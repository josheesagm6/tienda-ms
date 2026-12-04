package com.tienda.pedidos.dto;

import jakarta.validation.constraints.*;

public record ItemCompra(
        @NotNull(message = "El productoId es obligatorio") Long productoId,
        @NotNull @Min(value = 1, message = "La cantidad mínima es 1") Integer cantidad
) {}
