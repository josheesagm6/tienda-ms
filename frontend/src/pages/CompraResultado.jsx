import { Link, Navigate, useLocation } from 'react-router-dom';
import { formatear } from '../utils/carrito.js';

export default function CompraResultado() {
  const { state } = useLocation();

  // Si alguien entra directo a la URL sin pasar por el checkout, lo devolvemos al inicio.
  if (!state) return <Navigate to="/" replace />;

  const { exito, resumen } = state;

  return (
    <div className="container py-4" style={{ maxWidth: 720 }}>
      {exito ? (
        <div className="alert alert-success">
          <h4 className="alert-heading">¡Compra exitosa! 🎉</h4>
          <p className="mb-0">Gracias {resumen.nombre}, tu pedido está en camino.</p>
        </div>
      ) : (
        <div className="alert alert-danger">
          <h4 className="alert-heading">La compra no pudo completarse</h4>
          <p className="mb-0">El pago fue rechazado. Revisa tus datos e intenta nuevamente.</p>
        </div>
      )}

      <div className="card shadow-sm">
        <div className="card-body">
          <h5>Resumen del pedido</h5>
          <p className="text-muted">Entrega en: {resumen.direccion}</p>
          <ul className="list-group list-group-flush mb-3">
            {resumen.items.map((i) => (
              <li key={i.id} className="list-group-item d-flex justify-content-between">
                <span>{i.nombre} × {i.cantidad}</span>
                <span>{formatear((i.precioOferta ?? i.precio) * i.cantidad)}</span>
              </li>
            ))}
          </ul>
          <p className="mb-1">Subtotal: {formatear(resumen.subtotal)}</p>
          <p className="mb-1">Envío: {formatear(resumen.envio)}</p>
          <h5>Total: {formatear(resumen.totalFinal)}</h5>
        </div>
      </div>

      <div className="mt-4 d-flex gap-2">
        <Link to="/" className="btn btn-primary">Seguir comprando</Link>
        {!exito && <Link to="/checkout" className="btn btn-outline-danger">Reintentar pago</Link>}
      </div>
    </div>
  );
}
