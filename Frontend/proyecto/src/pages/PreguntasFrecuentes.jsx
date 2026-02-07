import { useState } from "react";
import "./infoPages.css";



const FAQS = [
  {
    q: "¿Hacéis pedidos para llevar?",
    a: "Sí. Puedes pedir para recoger o para llevar (según disponibilidad).",
  },
  {
    q: "¿Tenéis opciones sin gluten / sin lactosa?",
    a: "Tenemos toppings y combinaciones aptas, pero puede haber trazas. Si tienes alergias, escríbenos antes de pedir.",
  },
  {
    q: "¿Puedo personalizar mi bowl?",
    a: "Claro. Puedes elegir base, toppings y extras para adaptarlo a tu gusto.",
  },
  {
    q: "¿Cómo sé los ingredientes y alérgenos?",
    a: "En cada producto indicamos ingredientes principales. Si necesitas detalle de alérgenos, contáctanos y te lo enviamos.",
  },
  {
    q: "¿Hacéis envíos a domicilio?",
    a: "Depende de la zona. Consúltanos por mensaje y te confirmamos.",
  },
];

export default function PreguntasFrecuentes() {
  const [open, setOpen] = useState(0);

  return (
    <>
      <main className="lp-wrap">
        <header className="lp-header">
          <h1>Preguntas frecuentes</h1>
          <p>Aquí tienes las dudas más comunes. Si te falta algo, escríbenos desde la página de contacto.</p>
        </header>

        <section className="lp-card lp-faq">
          {FAQS.map((item, idx) => {
            const isOpen = open === idx;
            return (
              <button
                key={item.q}
                className={`lp-faq-item ${isOpen ? "open" : ""}`}
                onClick={() => setOpen(isOpen ? -1 : idx)}
                aria-expanded={isOpen}
              >
                <div className="lp-faq-q">
                  <span>{item.q}</span>
                  <span className="lp-faq-plus">{isOpen ? "–" : "+"}</span>
                </div>
                {isOpen && <div className="lp-faq-a">{item.a}</div>}
              </button>
            );
          })}
        </section>
      </main>


    </>
  );
}
