import { Navigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

// roles: lista de roles permitidos. Si no se indica, basta con iniciar sesión.
export default function RutaProtegida({ children, roles }) {
  const { usuario } = useAuth();

  if (!usuario) return <Navigate to="/login" replace />;
  if (roles && !roles.includes(usuario.rol)) {
    return <Navigate to={usuario.rol === 'VENDEDOR' ? '/admin' : '/'} replace />;
  }
  return children;
}
