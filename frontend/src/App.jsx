import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar.jsx';
import RutaProtegida from './components/RutaProtegida.jsx';
import Inicio from './pages/Inicio.jsx';
import Ofertas from './pages/Ofertas.jsx';
import Login from './pages/Login.jsx';
import Registro from './pages/Registro.jsx';
import Carrito from './pages/Carrito.jsx';
import Checkout from './pages/Checkout.jsx';
import CompraResultado from './pages/CompraResultado.jsx';
import Admin from './pages/Admin.jsx';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Routes>
          <Route path="/" element={<Inicio />} />
          <Route path="/ofertas" element={<Ofertas />} />
          <Route path="/login" element={<Login />} />
          <Route path="/registro" element={<Registro />} />
          <Route path="/carrito" element={<Carrito />} />
          <Route
            path="/checkout"
            element={<RutaProtegida roles={['CLIENTE', 'ADMIN']}><Checkout /></RutaProtegida>}
          />
          <Route path="/compra/resultado" element={<CompraResultado />} />
          <Route
            path="/admin"
            element={<RutaProtegida roles={['ADMIN', 'VENDEDOR']}><Admin /></RutaProtegida>}
          />
          <Route
            path="*"
            element={<div className="container py-5"><h2>Página no encontrada</h2></div>}
          />
        </Routes>
      </main>
    </>
  );
}
