import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import http from "../api/http";

/**
 * ✅ Validación de tarjeta ficticia (Luhn)
 * Esto NO cobra nada real, solo sirve para que parezca un pago real.
 */
function validarTarjeta(numero) {
  const limpio = numero.replace(/\s+/g, "");
  if (!/^\d{12,19}$/.test(limpio)) return false;

  let suma = 0;
  let duplicar = false;

  for (let i = limpio.length - 1; i >= 0; i--) {
    let digito = parseInt(limpio[i], 10);

    if (duplicar) {
      digito *= 2;
      if (digito > 9) digito -= 9;
    }

    suma += digito;
    duplicar = !duplicar;
  }

  return suma % 10 === 0;
}

export default function FinalizarCompra() {
  const { token } = useAuth();
  const navigate = useNavigate();

  /**
   * ✅ IMPORTANTE:
   * cart empieza en null para diferenciar:
   * - null => todavía no he cargado el carrito
   * - []   => carrito vacío
   */
  const [cart, setCart] = useState(null);

  // Datos del pedido
  const [direccion, setDireccion] = useState("");
  const [notas, setNotas] = useState("");

  // Pago ficticio
  const [tarjeta, setTarjeta] = useState("4242 4242 4242 4242");
  const [caducidad, setCaducidad] = useState("12/30");
  const [cvv, setCvv] = useState("123");

  const [mensaje, setMensaje] = useState("");
  const [cargando, setCargando] = useState(false);

  /**
   * ✅ Al entrar en la página:
   * leemos el carrito desde localStorage con las claves correctas:
   * - checkout_cart
   * - checkout_direccion
   */
  useEffect(() => {
    try {
      const savedCart = JSON.parse(localStorage.getItem("checkout_cart") || "[]");
      const savedDir = localStorage.getItem("checkout_direccion") || "";

      // Si no hay carrito, volvemos a productos
      if (!savedCart.length) {
        navigate("/productos");
        return;
      }

      setCart(savedCart);
      setDireccion(savedDir);
    } catch (e) {
      // Si hay algún error raro, volvemos a productos
      navigate("/productos");
    }
  }, [navigate]);

  /**
   * ✅ Total del carrito
   * (si cart aún es null, total es 0 para evitar errores)
   */
  const total = useMemo(() => {
    if (!cart) return 0;
    return cart.reduce((acc, item) => acc + (item.precio || 0) * item.cantidad, 0);
  }, [cart]);

  /**
   * ✅ Cuando el usuario pulsa "Pagar"
   * aquí es cuando se crea el pedido en la base de datos
   */
  const enviarPedido = async (e) => {
    e.preventDefault();
    setMensaje("");

    if (!direccion.trim()) return setMensaje("Por favor, introduce una dirección");
    if (!cart || cart.length === 0) return setMensaje("El carrito está vacío");

    // Validaciones de pago ficticio
    if (!validarTarjeta(tarjeta)) return setMensaje("Número de tarjeta no válido (simulado)");
    if (!/^\d{2}\/\d{2}$/.test(caducidad)) return setMensaje("Caducidad incorrecta (MM/YY)");
    if (!/^\d{3,4}$/.test(cvv)) return setMensaje("CVV incorrecto");

    setCargando(true);

    try {
      // ✅ Esto es lo que tu backend espera: items + direccion + notas
      const payload = {
        direccion,
        notas,
        items: cart.map((item) => ({
          productoId: item.productoId || item._id,
          cantidad: item.cantidad,
        })),
      };

      // ✅ Crear pedido en backend
      await http.post("/pedidos", payload, {
        headers: { Authorization: `Bearer ${token}` },
      });

      // ✅ Limpiar checkout (IMPORTANTE: estas claves son las correctas)
      localStorage.removeItem("checkout_cart");
      localStorage.removeItem("checkout_direccion");

      // Mensaje bonito y luego redirigir
      setMensaje("✅ Pedido creado correctamente");

      // Pequeño delay para que el usuario vea el mensaje
      setTimeout(() => {
        navigate("/mis-pedidos");
      }, 900);
    } catch (err) {
      setMensaje(err?.response?.data?.message || "Error al finalizar la compra");
    } finally {
      setCargando(false);
    }
  };

  /**
   * ✅ Si todavía está cargando el carrito (cart === null)
   * mostramos un texto de carga
   */
  if (cart === null) {
    return (
      <main className="container">
        <h1>Finalizar compra</h1>
        <p>Cargando carrito...</p>
      </main>
    );
  }

  return (
    <main className="container" style={{ maxWidth: 900 }}>
      <h1>Finalizar compra</h1>

      {mensaje && <div className="notice" style={{ marginTop: 10 }}>{mensaje}</div>}

      <div style={{ display: "grid", gridTemplateColumns: "1.2fr 0.8fr", gap: 16 }}>
        {/* ✅ FORMULARIO */}
        <form onSubmit={enviarPedido} className="card" style={{ padding: 16, borderRadius: 12 }}>
          <h3>Datos de envío</h3>

          <label style={{ display: "block", marginTop: 10 }}>
            Dirección
            <input
              value={direccion}
              onChange={(e) => setDireccion(e.target.value)}
              placeholder="Calle, número, piso..."
              style={{ width: "100%", padding: 10, marginTop: 6 }}
            />
          </label>

          <label style={{ display: "block", marginTop: 10 }}>
            Notas (opcional)
            <input
              value={notas}
              onChange={(e) => setNotas(e.target.value)}
              placeholder="Ej: llamar antes"
              style={{ width: "100%", padding: 10, marginTop: 6 }}
            />
          </label>

          <h3 style={{ marginTop: 16 }}>Pago (simulado)</h3>

          <label style={{ display: "block", marginTop: 10 }}>
            Número de tarjeta
            <input
              value={tarjeta}
              onChange={(e) => setTarjeta(e.target.value)}
              style={{ width: "100%", padding: 10, marginTop: 6 }}
            />
          </label>

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <label style={{ flex: 1 }}>
              Caducidad (MM/YY)
              <input
                value={caducidad}
                onChange={(e) => setCaducidad(e.target.value)}
                style={{ width: "100%", padding: 10, marginTop: 6 }}
              />
            </label>

            <label style={{ flex: 1 }}>
              CVV
              <input
                value={cvv}
                onChange={(e) => setCvv(e.target.value)}
                style={{ width: "100%", padding: 10, marginTop: 6 }}
              />
            </label>
          </div>

          <button className="btn btn--primary" disabled={cargando} style={{ marginTop: 16, width: "100%" }}>
            {cargando ? "Procesando..." : `Pagar ${total.toFixed(2)} €`}
          </button>

          <p style={{ fontSize: 12, opacity: 0.7, marginTop: 10 }}>
            * Pago de prueba. No se realiza ningún cobro real.
          </p>
        </form>

        {/* ✅ RESUMEN */}
        <aside className="card" style={{ padding: 16, borderRadius: 12 }}>
          <h3>Resumen del pedido</h3>

          <ul style={{ marginTop: 10 }}>
            {cart.map((item, i) => (
              <li key={i} style={{ marginBottom: 8 }}>
                {item.nombre} x {item.cantidad} — {item.precio} €
              </li>
            ))}
          </ul>

          <hr style={{ margin: "12px 0" }} />

          <strong>Total: {total.toFixed(2)} €</strong>
        </aside>
      </div>

      {/* ✅ Responsive simple */}
      <style>{`
        @media (max-width: 820px) {
          .container > div {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </main>
  );
}
