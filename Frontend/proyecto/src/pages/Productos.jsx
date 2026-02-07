import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom"; // ✅ AÑADIDO
import http from "../api/http";
import { useAuth } from "../auth/AuthContext";
import ProductCard from "../components/ProductCard";
import "./home.css"; 

export default function Home() {
  const { user } = useAuth();
  const navigate = useNavigate(); // ✅ AÑADIDO
  const [products, setProducts] = useState([]);
  const [cart, setCart] = useState([]);
  const [direccion, setDireccion] = useState("");
  const [msg, setMsg] = useState("");

  const load = async () => {
    const { data } = await http.get("/products");
    const list = data.productos || data.products || data || [];
    setProducts(list);
  };

  useEffect(() => {
    load();
  }, []);

  const addToCart = (p) => {
    const id = p._id;
    setCart((prev) => {
      const found = prev.find((x) => x.productoId === id);
      if (found) {
        return prev.map((x) =>
          x.productoId === id ? { ...x, cantidad: x.cantidad + 1 } : x
        );
      }
      return [
        ...prev,
        { productoId: id, nombre: p.nombre, precio: p.precio, cantidad: 1 },
      ];
    });
  };

  const total = useMemo(
    () => cart.reduce((s, i) => s + (i.precio || 0) * i.cantidad, 0),
    [cart]
  );

  // ✅ NUEVA FUNCIÓN (ANTES crearPedido)
  const irAFinalizarCompra = () => {
    setMsg("");

    if (cart.length === 0) {
      setMsg("Añade productos al carrito primero");
      return;
    }

    localStorage.setItem("checkout_cart", JSON.stringify(cart));
    localStorage.setItem("checkout_direccion", direccion || "");

    navigate("/finalizar-compra");
  };

  return (
    <div className="container">
      <div className="hero">
        <h1>Productos disponibles</h1>
        <p className="muted">
          Elige tu bowl, añade al carrito y crea tu pedido en 1 minuto.
        </p>
      </div>

      {msg && <div className="notice">{msg}</div>}

      <div className="mainWrapper">
        <div className="productsWrapper">
          <div className="grid">
            {products.map((p, index) => (
              <ProductCard
                key={p._id}
                p={{ ...p, __index: index }}
                onAdd={user ? addToCart : null}
              />
            ))}
          </div>
        </div>

        {user && (
          <div className="cartBox">
            <h2>Tu pedido</h2>

            {cart.length === 0 ? (
              <p className="muted">Aún no has añadido productos.</p>
            ) : (
              <>
                <ul className="cart__list">
                  {cart.map((i) => (
                    <li key={i.productoId} className="cart__item">
                      <span className="cart__name">{i.nombre}</span>
                      <span className="muted cart__qty">x{i.cantidad}</span>
                      <span className="cart__price">
                        {(i.precio * i.cantidad).toFixed(2)}€
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="cart__bottom">
                  <input
                    className="input"
                    placeholder="Dirección de entrega"
                    value={direccion}
                    onChange={(e) => setDireccion(e.target.value)}
                  />
                  <div className="cart__actions">
                    <div className="total">Total: {total.toFixed(2)}€</div>
                    <button
                      className="btn btn--primary"
                      onClick={irAFinalizarCompra}   // ✅ CAMBIADO
                    >
                      Finalizar compra
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      {!user && (
        <div className="cta">
          <div>
            <h2>¿Quieres pedir?</h2>
            <p className="muted">
              Inicia sesión o regístrate para crear tu pedido.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
