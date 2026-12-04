const CATALOGO = 'http://18.234.45.82:8081/api/v1';   // EC2 ec2-catalogo
const PEDIDOS = 'http://44.220.131.57:8082/api/v1';   // EC2 ec2-pedidos

async function peticion(url, opciones = {}) {
  const res = await fetch(url, opciones);
  const texto = await res.text();
  let datos = null;
  try { datos = texto ? JSON.parse(texto) : null; } catch { datos = null; }

  if (!res.ok) {
    let msg = datos?.message;
    if (!msg && datos && typeof datos === 'object') msg = Object.values(datos).join(', ');
    throw new Error(msg || 'Error en la solicitud');
  }
  return datos;
}

const auth = (token) => ({ Authorization: `Bearer ${token}` });

function conCuerpo(metodo, cuerpo, token) {
  return {
    method: metodo,
    headers: { 'Content-Type': 'application/json', ...(token ? auth(token) : {}) },
    body: JSON.stringify(cuerpo),
  };
}

export const api = {
  productos: () => peticion(`${CATALOGO}/productos`),
  categorias: () => peticion(`${CATALOGO}/categorias`),
  crearProducto: (token, datos) => peticion(`${CATALOGO}/productos`, conCuerpo('POST', datos, token)),
  eliminarProducto: (token, id) =>
    peticion(`${CATALOGO}/productos/${id}`, { method: 'DELETE', headers: auth(token) }),
  registro: (datos) => peticion(`${CATALOGO}/auth/registro`, conCuerpo('POST', datos)),
  login: (datos) => peticion(`${CATALOGO}/auth/login`, conCuerpo('POST', datos)),
  comprar: (token, datos) => peticion(`${PEDIDOS}/boletas`, conCuerpo('POST', datos, token)),
  todasBoletas: (token) => peticion(`${PEDIDOS}/admin/boletas`, { headers: auth(token) }),
};
