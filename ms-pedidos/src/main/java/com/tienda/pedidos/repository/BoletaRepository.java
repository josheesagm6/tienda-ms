package com.tienda.pedidos.repository;

import com.tienda.pedidos.model.Boleta;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface BoletaRepository extends JpaRepository<Boleta, Long> {
    List<Boleta> findByEmailCliente(String emailCliente);
}
