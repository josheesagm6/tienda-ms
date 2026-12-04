export const esEmailValido = (email) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

export function validarRegistro({ nombre = '', email = '', password = '' }) {
  const errores = {};
  if (!nombre.trim()) errores.nombre = 'Ingresa tu nombre';
  if (!esEmailValido(email)) errores.email = 'Email inválido';
  if (password.length < 6) errores.password = 'Mínimo 6 caracteres';
  return errores;
}

export function validarCheckout(datos) {
  const errores = {};
  if (!datos.nombre?.trim()) errores.nombre = 'Campo obligatorio';
  if (!datos.direccion?.trim()) errores.direccion = 'Campo obligatorio';
  if (!datos.ciudad?.trim()) errores.ciudad = 'Campo obligatorio';
  if (!/^\d{8,9}$/.test(datos.telefono || '')) errores.telefono = 'Entre 8 y 9 dígitos';
  if (!/^\d{16}$/.test((datos.tarjeta || '').replace(/\s/g, ''))) {
    errores.tarjeta = 'Debe tener 16 dígitos';
  }
  if (!/^(0[1-9]|1[0-2])\/\d{2}$/.test(datos.vencimiento || '')) {
    errores.vencimiento = 'Formato MM/AA';
  }
  if (!/^\d{3,4}$/.test(datos.cvv || '')) errores.cvv = 'Entre 3 y 4 dígitos';
  return errores;
}
