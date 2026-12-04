import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';

export default function Login() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setEnviando(true);
    try {
      const datos = await login(form.email, form.password);
      navigate(datos.rol === 'VENDEDOR' ? '/admin' : '/');
    } catch (err) {
      setError(err.message);
    } finally {
      setEnviando(false);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h2 className="mb-3">Iniciar sesión</h2>
      {error && <div className="alert alert-danger">{error}</div>}

      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label className="form-label" htmlFor="email">Email</label>
          <input id="email" className="form-control" type="email" name="email"
                 value={form.email} onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label" htmlFor="password">Contraseña</label>
          <input id="password" className="form-control" type="password" name="password"
                 value={form.password} onChange={handleChange} required />
        </div>
        <button className="btn btn-primary w-100" type="submit" disabled={enviando}>
          {enviando ? 'Entrando...' : 'Entrar'}
        </button>
      </form>

      <p className="mt-3">¿No tienes cuenta? <Link to="/registro">Regístrate</Link></p>
      <p className="text-muted small">
        Admin: admin@tienda.cl / admin123<br />
        Vendedor: vendedor@tienda.cl / vendedor123
      </p>
    </div>
  );
}
