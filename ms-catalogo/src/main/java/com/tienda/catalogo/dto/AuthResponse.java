package com.tienda.catalogo.dto;

public record AuthResponse(String token, String nombre, String email, String rol) {}
