import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard.jsx';
import { useProductos } from '../context/ProductosContext.jsx';
import { useCarrito } from '../context/CarritoContext.jsx';

export default function Inicio() {
  const { productos } = useProductos();
  const { agregar } = useCarrito();

  return (
    <div className="container py-4">
      <div className="p-4 p-md-5 mb-4 bg-light rounded-3 text-center">
        <h1 className="display-6 fw-bold">Bienvenido a la Tienda</h1>
        <p className="lead">Encuentra los mejores productos al mejor precio.</p>
        <Link to="/ofertas" className="btn btn-danger">Ver ofertas</Link>
      </div>

      {/* Grid responsivo: 1 columna en móvil, 2 en tablet, 4 en escritorio */}
      <div className="row g-4">
        {productos.map((p) => (
          <div key={p.id} className="col-12 col-sm-6 col-lg-3">
            <ProductCard producto={p} onAgregar={agregar} />
          </div>
        ))}
      </div>
    </div>
  );
}
