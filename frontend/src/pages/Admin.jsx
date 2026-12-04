import { useEffect, useState } from 'react';
import { api } from '../api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { useProductos } from '../context/ProductosContext.jsx';
import { formatear } from '../utils/carrito.js';

const FORM_VACIO = {
  nombre: '', categoriaId: '', precio: '', precioOferta: '', stock: '', talla: '', imagenUrl: '',
};

const CAMPOS = [
  { name: 'nombre', placeholder: 'Nombre', required: true },
  { name: 'precio', placeholder: 'Precio', type: 'number', required: true },
  { name: 'precioOferta', placeholder: 'Precio oferta (opcional)', type: 'number' },
  { name: 'stock', placeholder: 'Stock', type: 'number', required: true },
  { name: 'talla', placeholder: 'Talla' },
  { name: 'imagenUrl', placeholder: 'URL de imagen (opcional)' },
];

export default function Admin() {
  const { usuario } = useAuth();
  const { productos, recargar } = useProductos();
  const [categorias, setCategorias] = useState([]);
  const [boletas, setBoletas] = useState([]);
  const [nuevo, setNuevo] = useState(FORM_VACIO);
  const [aviso, setAviso] = useState(null);
  const esAdmin = usuario.rol === 'ADMIN';

  useEffect(() => {
    api.categorias()
      .then(setCategorias)
      .catch(() => setAviso({ tipo: 'danger', texto: 'No se pudieron cargar las categorías' }));
    api.todasBoletas(usuario.token)
      .then(setBoletas)
      .catch((e) => setAviso({ tipo: 'danger', texto: e.message }));
  }, [usuario.token]);

  const handleChange = (e) => setNuevo({ ...nuevo, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.crearProducto(usuario.token, {
        nombre: nuevo.nombre,
        precio: Number(nuevo.precio),
        precioOferta: nuevo.precioOferta ? Number(nuevo.precioOferta) : null,
        stock: Number(nuevo.stock),
        talla: nuevo.talla,
        imagenUrl: nuevo.imagenUrl,
        categoriaId: Number(nuevo.categoriaId),
      });
      setNuevo(FORM_VACIO);
      await recargar();
      setAviso({ tipo: 'success', texto: 'Producto guardado' });
    } catch (err) {
      setAviso({ tipo: 'danger', texto: err.message });
    }
  };

  const eliminar = async (id) => {
    if (!window.confirm('¿Eliminar este producto?')) return;
    try {
      await api.eliminarProducto(usuario.token, id);
      await recargar();
    } catch (err) {
      setAviso({ tipo: 'danger', texto: err.message });
    }
  };

  return (
    <div className="container py-4">
      <h2 className="mb-4">Panel {esAdmin ? 'de administrador' : 'de vendedor'}</h2>
      {aviso && <div className={`alert alert-${aviso.tipo}`}>{aviso.texto}</div>}

      <div className="row g-4">
        {esAdmin && (
          <div className="col-12 col-lg-4">
            <div className="card shadow-sm">
              <div className="card-body">
                <h5 className="mb-3">Agregar producto</h5>
                <form onSubmit={handleSubmit}>
                  {CAMPOS.map((c) => (
                    <input key={c.name} className="form-control mb-2" name={c.name}
                           type={c.type || 'text'} placeholder={c.placeholder}
                           value={nuevo[c.name]} onChange={handleChange} required={c.required} />
                  ))}
                  <select className="form-select mb-3" name="categoriaId"
                          value={nuevo.categoriaId} onChange={handleChange} required>
                    <option value="">Elige categoría</option>
                    {categorias.map((c) => (
                      <option key={c.id} value={c.id}>{c.nombre}</option>
                    ))}
                  </select>
                  <button className="btn btn-primary w-100">Guardar producto</button>
                </form>
              </div>
            </div>
          </div>
        )}

        <div className={esAdmin ? 'col-12 col-lg-8' : 'col-12'}>
          <h5>Productos</h5>
          <div className="table-responsive mb-4">
            <table className="table table-striped align-middle">
              <thead>
                <tr>
                  <th>Producto</th><th>Categoría</th><th>Precio</th><th>Oferta</th><th>Stock</th>
                  {esAdmin && <th></th>}
                </tr>
              </thead>
              <tbody>
                {productos.map((p) => (
                  <tr key={p.id}>
                    <td>{p.nombre}</td>
                    <td>{p.categoria}</td>
                    <td>{formatear(p.precio)}</td>
                    <td>{p.precioOferta != null ? formatear(p.precioOferta) : '—'}</td>
                    <td>{p.stock}</td>
                    {esAdmin && (
                      <td>
                        <button className="btn btn-sm btn-outline-danger" onClick={() => eliminar(p.id)}>
                          Eliminar
                        </button>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <h5>Boletas de compra</h5>
          {boletas.length === 0 && <p className="text-muted">Aún no hay boletas.</p>}
          {boletas.map((b) => (
            <div key={b.id} className="card mb-2">
              <div className="card-body">
                <strong>Boleta N° {b.id}</strong> · {b.emailCliente} · {new Date(b.fecha).toLocaleString('es-CL')}
                <br />
                <small className="text-muted">Despacho: {b.direccion} · Tarjeta ****{b.ultimos4Tarjeta}</small>
                <ul className="mb-1 mt-2">
                  {b.detalles.map((d) => (
                    <li key={d.id}>{d.nombreProducto} × {d.cantidad} · {formatear(d.subtotal)}</li>
                  ))}
                </ul>
                <strong>Total: {formatear(b.total)}</strong>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
