import ProductCard from '../components/ProductCard.jsx';
import { useProductos } from '../context/ProductosContext.jsx';
import { useCarrito } from '../context/CarritoContext.jsx';

export default function Ofertas() {
  const { productos } = useProductos();
  const { agregar } = useCarrito();
  const ofertas = productos.filter((p) => p.precioOferta != null);

  return (
    <div className="container py-4">
      <h2 className="mb-4">🔥 Productos en oferta</h2>
      {ofertas.length === 0 ? (
        <div className="alert alert-info">No hay ofertas por ahora.</div>
      ) : (
        <div className="row g-4">
          {ofertas.map((p) => (
            <div key={p.id} className="col-12 col-sm-6 col-lg-4">
              <ProductCard producto={p} onAgregar={agregar} />
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
