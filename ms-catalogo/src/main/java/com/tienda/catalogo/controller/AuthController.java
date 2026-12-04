package com.tienda.catalogo.controller;

import com.tienda.catalogo.dto.*;
import com.tienda.catalogo.model.*;
import com.tienda.catalogo.repository.UsuarioRepository;
import com.tienda.catalogo.security.JwtService;
import io.jsonwebtoken.Claims;
import io.jsonwebtoken.JwtException;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.server.ResponseStatusException;

@RestController
@RequestMapping("/api/v1/auth")
@Tag(name = "Autenticación")
public class AuthController {
    private final UsuarioRepository usuarios;
    private final PasswordEncoder encoder;
    private final JwtService jwt;

    public AuthController(UsuarioRepository usuarios, PasswordEncoder encoder, JwtService jwt) {
        this.usuarios = usuarios; this.encoder = encoder; this.jwt = jwt;
    }

    @PostMapping("/registro")
    @ResponseStatus(HttpStatus.CREATED)
    public AuthResponse registro(@Valid @RequestBody RegistroRequest r) {
        String email = r.email().trim().toLowerCase();
        if (usuarios.existsByEmail(email))
            throw new ResponseStatusException(HttpStatus.CONFLICT, "El email ya está registrado");
        Usuario u = usuarios.save(Usuario.builder().nombre(r.nombre().trim()).email(email)
                .password(encoder.encode(r.password())).rol(Rol.CLIENTE).build());
        return respuesta(u);
    }

    @PostMapping("/login")
    public AuthResponse login(@Valid @RequestBody LoginRequest r) {
        Usuario u = usuarios.findByEmail(r.email().trim().toLowerCase())
                .filter(x -> encoder.matches(r.password(), x.getPassword()))
                .orElseThrow(() -> new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Credenciales inválidas"));
        return respuesta(u);
    }

    @PostMapping("/refresh")
    public AuthResponse refresh(@RequestHeader("Authorization") String header) {
        try {
            Claims c = jwt.validar(header.replace("Bearer ", ""));
            String rol = c.get("rol", String.class);
            String nombre = c.get("nombre", String.class);
            String token = jwt.generarToken(c.getSubject(), Rol.valueOf(rol), nombre);
            return new AuthResponse(token, nombre, c.getSubject(), rol);
        } catch (JwtException | IllegalArgumentException e) {
            throw new ResponseStatusException(HttpStatus.UNAUTHORIZED, "Token inválido o expirado");
        }
    }

    private AuthResponse respuesta(Usuario u) {
        return new AuthResponse(jwt.generarToken(u.getEmail(), u.getRol(), u.getNombre()),
                u.getNombre(), u.getEmail(), u.getRol().name());
    }
}
