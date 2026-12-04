import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { useCarrito } from '../context/CarritoContext.jsx';

export default function Navbar() {
  const { usuario, logout } = useAuth();
  const { totalItems } = useCarrito();
  const navigate = useNavigate();

  const esVendedor = usuario?.rol === 'VENDEDOR';
  const esAdmin = usuario?.rol === 'ADMIN';

  const salir = () => {
    logout();
    navigate('/');
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top">
      <div className="container">
        <Link className="navbar-brand" to={esVendedor ? '/admin' : '/'}>Mi Tienda</Link>
        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#menuPrincipal"
        >
          <span className="navbar-toggler-icon"></span>
        </button>

        <div className="collapse navbar-collapse" id="menuPrincipal">
          <ul className="navbar-nav me-auto">
            {!esVendedor && (
              <>
                <li className="nav-item"><Link className="nav-link" to="/">Inicio</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/ofertas">Ofertas</Link></li>
              </>
            )}
            {(esAdmin || esVendedor) && (
              <li className="nav-item"><Link className="nav-link" to="/admin">Panel</Link></li>
            )}
          </ul>

          <ul className="navbar-nav align-items-lg-center">
            {!esVendedor && (
              <li className="nav-item">
                <Link className="nav-link" to="/carrito">
                  🛒 Carrito <span className="badge bg-primary">{totalItems}</span>
                </Link>
              </li>
            )}
            {usuario ? (
              <>
                <li className="nav-item"><span className="nav-link">Hola, {usuario.nombre}</span></li>
                <li className="nav-item">
                  <button className="btn btn-outline-light btn-sm" onClick={salir}>Salir</button>
                </li>
              </>
            ) : (
              <>
                <li className="nav-item"><Link className="nav-link" to="/login">Login</Link></li>
                <li className="nav-item"><Link className="nav-link" to="/registro">Registro</Link></li>
              </>
            )}
          </ul>
        </div>
      </div>
    </nav>
  );
}
