import { createContext, useContext, useEffect, useReducer } from 'react';
import { carritoReducer, calcularTotal } from '../utils/carrito.js';

const CarritoContext = createContext(null);

export function CarritoProvider({ children }) {
  const [items, dispatch] = useReducer(
    carritoReducer,
    [],
    () => JSON.parse(localStorage.getItem('carrito')) ?? []
  );

  useEffect(() => {
    localStorage.setItem('carrito', JSON.stringify(items));
  }, [items]);

  const agregar = (producto) => dispatch({ type: 'AGREGAR', producto });
  const totalItems = items.reduce((n, i) => n + i.cantidad, 0);
  const total = calcularTotal(items);

  return (
    <CarritoContext.Provider value={{ items, dispatch, agregar, totalItems, total }}>
      {children}
    </CarritoContext.Provider>
  );
}

export const useCarrito = () => useContext(CarritoContext);
