// Da formato de pesos chilenos: 15990 -> $15.990
export const formatear = (valor) =>
  `$${Number(valor || 0).toLocaleString('es-CL')}`;

export const precioFinal = (producto) =>
  producto?.precioOferta != null ? Number(producto.precioOferta) : Number(producto?.precio || 0);

export const calcularTotal = (items) =>
  (items || []).reduce(
    (total, item) => total + precioFinal(item) * Number(item.cantidad || 0),
    0,
  );

export const carritoReducer = (items, action) => {
  switch (action.type) {
    case 'AGREGAR': {
      const existente = items.find((item) => item.id === action.producto.id);
      if (existente) {
        return items.map((item) =>
          item.id === action.producto.id
            ? { ...item, cantidad: item.cantidad + 1 }
            : item,
        );
      }
      return [...items, { ...action.producto, cantidad: 1 }];
    }
    case 'CAMBIAR_CANTIDAD':
      if (action.cantidad <= 0) {
        return items.filter((item) => item.id !== action.id);
      }
      return items.map((item) =>
        item.id === action.id ? { ...item, cantidad: action.cantidad } : item,
      );
    case 'QUITAR':
      return items.filter((item) => item.id !== action.id);
    case 'VACIAR':
      return [];
    default:
      return items;
  }
};
