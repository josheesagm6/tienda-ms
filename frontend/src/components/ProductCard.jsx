import { formatear, precioFinal } from '../utils/carrito.js';

export default function ProductCard({ producto, onAgregar }) {
  const enOferta = producto.precioOferta != null;

  return (
    <div className="card h-100 shadow-sm">
      <img src={producto.imagen} className="card-img-top" alt={producto.nombre} />
      <div className="card-body d-flex flex-column">
        <h5 className="card-title">{producto.nombre}</h5>
        <p className="text-muted small mb-2">{producto.categoria}</p>
        <div className="mt-auto">
          {enOferta && (
            <span className="text-decoration-line-through text-muted me-2">
              {formatear(producto.precio)}
            </span>
          )}
          <span className={enOferta ? 'text-danger fw-bold' : 'fw-bold'}>
            {formatear(precioFinal(producto))}
          </span>
          <button className="btn btn-primary w-100 mt-2" onClick={() => onAgregar(producto)}>
            Agregar al carrito
          </button>
        </div>
      </div>
    </div>
  );
}
