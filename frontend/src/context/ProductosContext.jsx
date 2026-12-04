import { createContext, useCallback, useContext, useEffect, useState } from 'react';
import { api } from '../api.js';

const ProductosContext = createContext(null);

// Adapta el producto del backend al formato que usan las tarjetas
const normalizar = (p) => ({
  ...p,
  categoria: p.categoria?.nombre ?? 'Sin categoría',
  imagen: p.imagenUrl || 'https://placehold.co/400x300?text=Sin+foto',
});

export function ProductosProvider({ children }) {
  const [productos, setProductos] = useState([]);
  const [error, setError] = useState('');

  const recargar = useCallback(
    () =>
      api.productos()
        .then((lista) => { setProductos(lista.map(normalizar)); setError(''); })
        .catch((e) => setError(e.message)),
    []
  );

  useEffect(() => { recargar(); }, [recargar]);

  return (
    <ProductosContext.Provider value={{ productos, error, recargar }}>
      {children}
    </ProductosContext.Provider>
  );
}

export const useProductos = () => useContext(ProductosContext);
