import { Link } from "react-router-dom";
import "./inicio.css";

// IMÁGENES
import heroDesktop from "../assets/products/hero-acai-love.jpg";
import heroMobile from "../assets/products/hero-acai-love-mobile.jpg";

import tropical from "../assets/products/bloque-tropical.jpg";
import proteico from "../assets/products/bloque-proteico.jpg";
import berry from "../assets/products/bloque-berry.jpg";

import lifestyle from "../assets/products/lifestyle-acai.jpg";
import ingredientes from "../assets/products/ingredientes-acai.jpg";

import logo from "../assets/products/logo-acai-love.png";

export default function Inicio() {
  return (
    <div className="in-home">
      {/* HERO */}
      <section className="in-hero">
        <div className="in-hero-bg" />

        <div className="in-container in-hero-inner">
          <div className="in-hero-left">
           

            <h1 className="in-title">
              Tu bowl de açaí,<br /> en 1 minuto
            </h1>

            <p className="in-subtitle">
              Elige tu sabor favorito, añádelo al carrito y crea tu pedido
              de forma rápida y sencilla.
            </p>

            <div className="in-cta">
              <Link to="/productos" className="in-btn in-btn-primary">
                Ver menú
              </Link>
              <a href="#estilos" className="in-btn in-btn-ghost">
                Descubrir sabores
              </a>
            </div>

            <div className="in-highlights">
              <span className="in-pill">Ingredientes naturales</span>
              <span className="in-pill">Preparado al momento</span>
              <span className="in-pill">Pedido rápido</span>
            </div>
          </div>

          <div className="in-hero-right">
            <picture>
              <source media="(max-width: 768px)" srcSet={heroDesktop} />

              <img
                src={heroDesktop}
                alt="Açai bowl Açai Love"
                className="in-hero-img"
                loading="eager"
              />
            </picture>
          </div>
        </div>
      </section>

      {/* ESTILOS */}
      <section className="in-section" id="estilos">
        <div className="in-container">
          <h2 className="in-h2">Elige tu estilo</h2>
          <p className="in-p">
            Tres formas de disfrutar el açaí. Encuentra la tuya.
          </p>

          <div className="in-grid3">
            <Estilo
              img={tropical}
              title="Tropical"
              text="Mango, coco y piña. Fresco y lleno de color."
            />
            <Estilo
              img={proteico}
              title="Proteico"
              text="Con proteína y peanut butter. Más saciante."
            />
            <Estilo
              img={berry}
              title="Berry"
              text="Fresas, arándanos y granola crujiente."
            />
          </div>
        </div>
      </section>

      {/* MARCA */}
      <section className="in-section in-section-soft">
        <div className="in-container in-grid2">
          <div>
            <h2 className="in-h2">Açai Love, hecho con cariño</h2>
            <p className="in-p">
              Nos gusta el açaí bien hecho: ingredientes de calidad,
              combinaciones equilibradas y una experiencia fácil desde el
              primer click.
            </p>

            <div className="in-features">
              <Feature text="Ingredientes frescos y seleccionados" />
              <Feature text="Preparado al momento" />
              <Feature text="Pedido sencillo y rápido" />
            </div>
          </div>

          <div className="in-side">
            <img src={lifestyle} alt="Lifestyle Açai Love" />
          </div>
        </div>
      </section>

      {/* INGREDIENTES */}
      <section className="in-section">
        <div className="in-container in-grid2">
          <div className="in-side">
            <img src={ingredientes} alt="Ingredientes Açai" />
          </div>

          <div>
            <h2 className="in-h2">Ingredientes que hablan por si solos</h2>
            <p className="in-p">
              Açaí, fruta fresca y toppings que convierten cada bowl
              en un pequeño ritual diario.
            </p>

            <Link to="/productos" className="in-btn in-btn-primary">
              Ver todos los productos
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

/* COMPONENTES INTERNOS */

function Estilo({ img, title, text }) {
  return (
    <div className="in-card">
      <img src={img} alt={title} loading="lazy" />
      <div className="in-card-body">
        <h3>{title}</h3>
        <p>{text}</p>
        <Link to="/productos" className="in-link">
          Ver menú →
        </Link>
      </div>
    </div>
  );
}

function Feature({ text }) {
  return (
    <div className="in-feature">
      <span className="in-dot" />
      <p>{text}</p>
    </div>
  );
}
