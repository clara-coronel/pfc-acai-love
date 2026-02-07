import { useState } from "react";
import "./infoPages.css";



export default function Contacto() {
  const [form, setForm] = useState({ nombre: "", email: "", mensaje: "" });
  const [ok, setOk] = useState("");

  const onChange = (e) => setForm((p) => ({ ...p, [e.target.name]: e.target.value }));

  const onSubmit = (e) => {
    e.preventDefault();
    // Aquí puedes conectarlo a tu backend / enviar email
    setOk("¡Gracias! Hemos recibido tu mensaje 😊");
    setForm({ nombre: "", email: "", mensaje: "" });
  };

  return (
    <>
      <main className="lp-wrap">
        <header className="lp-header">
          <h1>Contacto</h1>
          <p>¿Tienes dudas o quieres hacer un pedido? Escríbenos y te respondemos lo antes posible.</p>
        </header>

        <section className="lp-card lp-contact">

          <form className="lp-form" onSubmit={onSubmit}>
            <label>
              Nombre
              <input
                name="nombre"
                value={form.nombre}
                onChange={onChange}
                placeholder="Tu nombre"
                required
              />
            </label>

            <label>
              Email
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={onChange}
                placeholder="tuemail@email.com"
                required
              />
            </label>

            <label>
              Mensaje
              <textarea
                name="mensaje"
                value={form.mensaje}
                onChange={onChange}
                placeholder="Cuéntanos en qué podemos ayudarte..."
                rows={5}
                required
              />
            </label>

            <button className="lp-btn" type="submit">Enviar</button>

            {ok && <p className="lp-ok">{ok}</p>}
          </form>

          <aside className="lp-aside">
            <h3>Datos</h3>
            <p><strong>Açai Love</strong></p>
            <p>Avenida Constitución 123, Villena - Alicante</p>
            <p><strong>Email:</strong> info@acailove.com</p>
            <p><strong>Horario:</strong> L–S 10:00–21:00</p>
          </aside>
        </section>
      </main>

    </>
  );
}
