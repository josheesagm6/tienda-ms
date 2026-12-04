import { Link } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext.jsx';
import { formatear, precioFinal } from '../utils/carrito.js';

export default function Carrito() {
  const { items, dispatch, total } = useCarrito();

  if (items.length === 0) {
    return (
      <div className="container py-5">
        <div className="alert alert-info">Tu carrito está vacío.</div>
        <Link to="/" className="btn btn-primary">Ir a la tienda</Link>
      </div>
    );
  }

  return (
    <div className="container py-4">
      <h2 className="mb-3">Carrito de compras</h2>

      <div className="table-responsive">
        <table className="table align-middle">
          <thead>
            <tr>
              <th>Producto</th><th>Precio</th><th>Cantidad</th><th>Subtotal</th><th></th>
            </tr>
          </thead>
          <tbody>
            {items.map((i) => (
              <tr key={i.id}>
                <td>{i.nombre}</td>
                <td>{formatear(precioFinal(i))}</td>
                <td>
                  <div className="input-group input-group-sm" style={{ maxWidth: 130 }}>
                    <button className="btn btn-outline-secondary"
                      onClick={() => dispatch({ type: 'CAMBIAR_CANTIDAD', id: i.id, cantidad: i.cantidad - 1 })}>−</button>
                    <span className="form-control text-center">{i.cantidad}</span>
                    <button className="btn btn-outline-secondary"
                      onClick={() => dispatch({ type: 'CAMBIAR_CANTIDAD', id: i.id, cantidad: i.cantidad + 1 })}>+</button>
                  </div>
                </td>
                <td>{formatear(precioFinal(i) * i.cantidad)}</td>
                <td>
                  <button className="btn btn-sm btn-danger"
                    onClick={() => dispatch({ type: 'QUITAR', id: i.id })}>Quitar</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="d-flex flex-column flex-md-row justify-content-between align-items-md-center gap-3">
        <h4 className="m-0">Total: {formatear(total)}</h4>
        <Link to="/checkout" className="btn btn-success">Continuar al pago</Link>
      </div>
    </div>
  );
}
