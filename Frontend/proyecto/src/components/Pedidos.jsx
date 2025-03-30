import React, { useState } from "react";
import "bootstrap/dist/css/bootstrap.min.css";
// Importar los componentes desde UI.jsx (Button y Card)
import { Button, Card } from "../ui/UI";

// Datos de los menús disponibles
const menuItems = [
  { id: 1, name: "Menú Brasilero", price: 8, image: "/acai_brasilero.jpg" },
  { id: 2, name: "Menú Tropical", price: 8.5, image: "/tropical.jpg" },
  { id: 3, name: "Menú Exótico", price: 9, image: "/exotico.jpg" },
];

// Datos de los extras disponibles
const extras = [
  { id: 101, name: "Granola", price: 1 },
  { id: 102, name: "Miel", price: 0.5 },
  { id: 103, name: "Frutas Extra", price: 1.5 },
];

const Pedidos = () => {
  // Estado para el carrito de compras
  const [cart, setCart] = useState([]);

  // Función para agregar un ítem al carrito
  const addToCart = (item, extras = []) => {
    // Se calcula el precio total, sumando el precio del ítem con los extras
    const totalPrice = item.price + extras.reduce((acc, extra) => acc + extra.price, 0);
    // Se agrega el nuevo ítem al carrito
    const newItem = { ...item, extras, totalPrice };
    setCart([...cart, newItem]);
  };

  // Función para eliminar un ítem del carrito por su índice
  const removeFromCart = (index) => {
    // Filtrar el carrito para eliminar el ítem en la posición indicada
    setCart(cart.filter((_, i) => i !== index));
  };

  // Calcular el total del carrito
  const total = cart.reduce((acc, item) => acc + item.totalPrice, 0);

  return (
    <div className="container mt-4">
      <h2 className="text-center">Realizar Pedido</h2>
      <div className="row">
        {/* Menú de selección */}
        <div className="col-md-6">
          <h4>Selecciona tu Menú</h4>
          <div className="row">
            {menuItems.map((item) => (
              <div key={item.id} className="col-md-6 mb-3">
                <Card className="p-3 text-center">
                  <img src={item.image} alt={item.name} className="img-fluid rounded" />
                  <h5>{item.name}</h5>
                  <p>€{item.price.toFixed(2)}</p>
                  {/* Botón para agregar el menú al carrito */}
                  <Button onClick={() => addToCart(item)}>Agregar</Button>
                </Card>
              </div>
            ))}
          </div>
        </div>

        {/* Sección de personalización */}
        <div className="col-md-6">
          <h4>Personaliza tu Pedido</h4>
          {menuItems.map((item) => (
            <div key={item.id} className="mb-4">
              <h5>{item.name}</h5>
              {/* Botones para agregar extras al pedido */}
              {extras.map((extra) => (
                <Button key={extra.id} className="m-1" onClick={() => addToCart(item, [extra])}>
                  {extra.name} (+€{extra.price})
                </Button>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Carrito de compras */}
      <div className="mt-5">
        <h3>Carrito</h3>
        {cart.length > 0 ? (
          <ul className="list-group">
            {cart.map((item, index) => (
              <li key={index} className="list-group-item d-flex justify-content-between align-items-center">
                {/* Nombre del ítem, extras y precio total */}
                {item.name} {item.extras.length > 0 && `+ ${item.extras.map((e) => e.name).join(", ")}`} - €{item.totalPrice.toFixed(2)}
                {/* Botón para eliminar el ítem del carrito */}
                <Button onClick={() => removeFromCart(index)} className="btn-danger">X</Button>
              </li>
            ))}
            {/* Mostrar el total del carrito */}
            <li className="list-group-item"><strong>Total: €{total.toFixed(2)}</strong></li>
          </ul>
        ) : (
          <p>Tu carrito está vacío</p>
        )}
      </div>
    </div>
  );
};

export default Pedidos;
