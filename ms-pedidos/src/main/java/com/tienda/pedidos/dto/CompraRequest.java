package com.tienda.pedidos.dto;

import jakarta.validation.Valid;
import jakarta.validation.constraints.*;
import java.util.List;

public record CompraRequest(
        @NotEmpty(message = "El carrito está vacío") @Valid List<ItemCompra> items,

        @NotBlank(message = "La dirección de despacho es obligatoria") String direccion,

        @NotBlank(message = "El nombre del titular es obligatorio") String nombreTitular,

        @NotBlank @Pattern(regexp = "\\d{16}", message = "La tarjeta debe tener 16 dígitos") String numeroTarjeta,

        @NotBlank @Pattern(regexp = "(0[1-9]|1[0-2])/\\d{2}", message = "El vencimiento debe ser MM/AA") String vencimiento,

        @NotBlank @Pattern(regexp = "\\d{3,4}", message = "CVV inválido") String cvv
) {}
