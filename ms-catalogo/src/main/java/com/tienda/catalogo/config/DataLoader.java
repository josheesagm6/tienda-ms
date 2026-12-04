package com.tienda.catalogo.config;

import com.tienda.catalogo.model.*;
import com.tienda.catalogo.repository.*;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.*;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataLoader {

    @Bean
    CommandLineRunner cargarDatos(UsuarioRepository usuarios, CategoriaRepository categorias,
                                  ProductoRepository productos, PasswordEncoder encoder) {
        return args -> {
            if (usuarios.count() > 0) return;

            usuarios.save(Usuario.builder().nombre("Administrador").email("admin@tienda.cl")
                    .password(encoder.encode("admin123")).rol(Rol.ADMIN).build());
            usuarios.save(Usuario.builder().nombre("Vendedor").email("vendedor@tienda.cl")
                    .password(encoder.encode("vendedor123")).rol(Rol.VENDEDOR).build());
            Categoria ropa = categorias.save(Categoria.builder().nombre("Ropa").build());
            Categoria calzado = categorias.save(Categoria.builder().nombre("Calzado").build());
            Categoria accesorios = categorias.save(Categoria.builder().nombre("Accesorios").build());

            productos.save(Producto.builder().nombre("Camiseta básica").precio(15990).precioOferta(11990)
                    .stock(30).talla("M")
                    .imagenUrl("https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkhsy1QCO87ckVq4GZEBqskeEQ8ngScna7K50r1Z0jAHuh9wGEeprVccm9&s=10")
                    .categoria(ropa).build());

            productos.save(Producto.builder().nombre("Zapatillas running").precio(49990)
                    .stock(15).talla("42")
                    .imagenUrl("https://static.nike.com/a/images/f_auto,cs_srgb/w_1536,c_limit/b1f4c576-8c61-4f46-9e0e-c3d6a40dcc20/zapatillas-react.jpg")
                    .categoria(calzado).build());

            productos.save(Producto.builder().nombre("Mochila urbana").precio(29990).precioOferta(22990)
                    .stock(20).talla("Única")
                    .imagenUrl("https://cl-cenco-pim-resizer.ecomm.cencosud.com/unsafe/adaptive-fit-in/3840x0/filters:quality(75)/prd-cl/product-medias/669872fd-0041-4e2b-adf2-4f9adbde562f/MKL3X991L1/MKL3X991L1-1/1695417146040-MKL3X991L1-1-2.jpg")
                    .categoria(accesorios).build());

            productos.save(Producto.builder().nombre("Gorra deportiva").precio(9990)
                    .stock(25).talla("Única")
                    .imagenUrl("https://xcdn.next.co.uk/common/items/default/default/itemimages/3_4Ratio/product/lge/Y47357s.jpg?im=Resize,width=750")
                    .categoria(accesorios).build());
        };
    }
}
