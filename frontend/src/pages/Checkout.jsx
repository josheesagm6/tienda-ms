import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCarrito } from '../context/CarritoContext.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { api } from '../api.js';
import { validarCheckout } from '../utils/validaciones.js';
import { formatear } from '../utils/carrito.js';

const CAMPOS = [
  { name: 'nombre', label: 'Nombre completo' },
  { name: 'direccion', label: 'Dirección de envío' },
  { name: 'ciudad', label: 'Ciudad' },
  { name: 'telefono', label: 'Teléfono' },
  { name: 'tarjeta', label: 'Número de tarjeta (16 dígitos)' },
  { name: 'vencimiento', label: 'Vencimiento (MM/AA)' },
  { name: 'cvv', label: 'CVV', type: 'password' },
];

export default function Checkout() {
  const { items, total, dispatch } = useCarrito();
  const { usuario } = useAuth();
  const navigate = useNavigate();
  const [datos, setDatos] = useState({
    nombre: '', direccion: '', ciudad: '', telefono: '', tarjeta: '', vencimiento: '', cvv: '',
  });
  const [errores, setErrores] = useState({});
  const [errorGeneral, setErrorGeneral] = useState('');
  const [enviando, setEnviando] = useState(false);

  const handleChange = (e) => setDatos({ ...datos, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorGeneral('');
    const erroresForm = validarCheckout(datos);
    setErrores(erroresForm);
    if (Object.keys(erroresForm).length > 0) return;

    setEnviando(true);
    const direccion = `${datos.direccion}, ${datos.ciudad}`;
    try {
      // El backend valida la tarjeta, descuenta el stock y calcula el total
      const boleta = await api.comprar(usuario.token, {
        items: items.map((i) => ({ productoId: i.id, cantidad: i.cantidad })),
        direccion,
        nombreTitular: datos.nombre,
        numeroTarjeta: datos.tarjeta.replace(/\s/g, ''),
        vencimiento: datos.vencimiento,
        cvv: datos.cvv,
      });

      const resumen = {
        nombre: datos.nombre,
        direccion,
        items,
        subtotal: boleta.total,
        envio: 0,
        totalFinal: boleta.total,
      };
      dispatch({ type: 'VACIAR' });
      navigate('/compra/resultado', { state: { exito: true, resumen } });
    } catch (err) {
      setErrorGeneral(err.message);
    } finally {
      setEnviando(false);
    }
  };

  if (items.length === 0) {
    return <div className="container py-5"><div className="alert alert-warning">Tu carrito está vacío.</div></div>;
  }

  return (
    <div className="container py-4">
      <h2 className="mb-4">Datos de envío y pago</h2>
      {errorGeneral && <div className="alert alert-danger">{errorGeneral}</div>}

      <div className="row g-4">
        <div className="col-12 col-lg-7">
          <form onSubmit={handleSubmit} noValidate>
            {CAMPOS.map((c) => (
              <div className="mb-3" key={c.name}>
                <label className="form-label" htmlFor={c.name}>{c.label}</label>
                <input
                  id={c.name}
                  name={c.name}
                  type={c.type || 'text'}
                  className={`form-control ${errores[c.name] ? 'is-invalid' : ''}`}
                  value={datos[c.name]}
                  onChange={handleChange}
                />
                {errores[c.name] && <div className="invalid-feedback">{errores[c.name]}</div>}
              </div>
            ))}
            <button className="btn btn-success w-100" type="submit" disabled={enviando}>
              {enviando ? 'Procesando...' : 'Pagar ahora'}
            </button>
          </form>
        </div>

        <div className="col-12 col-lg-5">
          <div className="card shadow-sm">
            <div className="card-body">
              <h5>Resumen</h5>
              <p className="mb-1">Productos: {items.reduce((n, i) => n + i.cantidad, 0)}</p>
              <hr />
              <p className="fw-bold">Total: {formatear(total)}</p>
              <p className="text-muted small mb-0">El total final lo calcula el servidor con los precios del catálogo.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
