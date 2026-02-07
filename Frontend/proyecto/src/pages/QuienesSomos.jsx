import { useEffect } from "react";
import { Link } from "react-router-dom";
import "./infoPages.css";

import bowlImg from "../assets/products/about-bowl.jpg";
import ingredientsImg from "../assets/products/about-ingredients.jpg";

export default function QuienesSomos() {
  useEffect(() => {
    const img = document.querySelector(".scroll-rotate");

    const onScroll = () => {
      if (!img) return;
      const rotation = window.scrollY * 0.12;
      img.style.transform = `rotate(${rotation}deg)`;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <main className="lp-wrap">
      <header className="lp-header">
        <h1>Quiénes somos</h1>
        <p>
          Açai Love nace desde la ilusión de emprender, cuidarse y disfrutar de algo rico
          sin complicaciones.
        </p>
      </header>

      {/* BLOQUE 1 */}
      <section className="lp-card lp-about">
        <div className="lp-about__text">
          <h2 className="lp-title">Hola 🤍</h2>

          <p>
            Soy una chica de 22 años y llevo con esta idea en la cabeza desde los 17.
            Siempre he tenido esa ilusión de emprender algo propio, algo que me representara
            y con lo que pudiera conectar de verdad.
          </p>

          <p>
            Con el tiempo descubrí el açaí y me enamoró: es fresco, está buenísimo y te hace
            sentir bien sin obsesiones ni reglas imposibles.
          </p>

          <p>
            Así nació <strong>Açai Love</strong>, una marca pequeña, cercana y hecha con mucho cariño
            para que lo pruebes, lo disfrutes y lo integres en tu día a día.
          </p>

          <div className="lp-actions">
            <Link className="btn btn--primary" to="/productos">
              Ver productos
            </Link>
            <Link className="btn btn--ghost" to="/contacto">
              Contacto
            </Link>
          </div>
        </div>

        <div className="lp-about__visual">
          <img
            src={bowlImg}
            alt="Bowl de açaí"
            className="lp-about__bowl scroll-rotate"
          />
          <p className="lp-muted lp-about__hint"></p>
        </div>
      </section>

      {/* BLOQUE 2 */}
      <section className="lp-card lp-about lp-about--reverse" style={{ marginTop: 18 }}>
        <div className="lp-about__text">
          <h2 className="lp-title">Lo que nos importa</h2>

          <ul className="lp-about__list">
            <li>
              <strong>Cercanía:</strong> detrás de la marca hay una persona real, accesible y cercana.
            </li>
            <li>
              <strong>Confianza:</strong> queremos que sepas qué comes y por qué.
            </li>
            <li>
              <strong>Equilibrio:</strong> cuidarte sin obsesiones ni “dietas milagro”.
            </li>
            <li>
              <strong>Calidad:</strong> ingredientes sencillos, combinaciones ricas y bien pensadas.
            </li>
          </ul>

          <p className="lp-note">
            Si es tu primera vez con el açaí, empieza por un bowl clásico con fruta y granola 🤍
          </p>

          <div className="lp-actions">
            <Link className="btn btn--ghost" to="/blog">
              Ir al blog
            </Link>
            <Link className="btn btn--primary" to="/productos">
              Probar un bowl
            </Link>
          </div>
        </div>

        <div className="lp-about__image">
          <img src={ingredientsImg} alt="Ingredientes del açaí" />
        </div>
      </section>
    </main>
  );
}
