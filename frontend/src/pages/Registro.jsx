import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext.jsx';
import { validarRegistro } from '../utils/validaciones.js';

const CAMPOS = [
  { name: 'nombre', label: 'Nombre', type: 'text' },
  { name: 'email', label: 'Email', type: 'email' },
  { name: 'password', label: 'Contraseña', type: 'password' },
];

export default function Registro() {
  const { registrar } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({ nombre: '', email: '', password: '' });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral('');
    const erroresForm = validarRegistro(form);
    setErrores(erroresForm);
    if (Object.keys(erroresForm).length > 0) return;

    try {
      await registrar(form);
      navigate('/login');
    } catch (err) {
      setErrorGeneral(err.message);
    }
  };

  return (
    <div className="container py-5" style={{ maxWidth: 420 }}>
      <h2 className="mb-3">Crear cuenta</h2>
      {errorGeneral && <div className="alert alert-danger">{errorGeneral}</div>}

      <form onSubmit={handleSubmit} noValidate>
        {CAMPOS.map((c) => (
          <div className="mb-3" key={c.name}>
            <label className="form-label" htmlFor={c.name}>{c.label}</label>
            <input
              id={c.name}
              name={c.name}
              type={c.type}
              className={`form-control ${errores[c.name] ? 'is-invalid' : ''}`}
              value={form[c.name]}
              onChange={handleChange}
            />
            {errores[c.name] && <div className="invalid-feedback">{errores[c.name]}</div>}
          </div>
        ))}
        <button className="btn btn-success w-100" type="submit">Registrarme</button>
      </form>

      <p className="mt-3">¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link></p>
    </div>
  );
}
