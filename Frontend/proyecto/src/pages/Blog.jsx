import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./infoPages.css";

import heroImg from "../assets/products/blog-hero.jpg";
import postImg1 from "../assets/products/blog-post-1.jpg";
import ingredientsImg from "../assets/products/blog-ingredients.jpg";
import lifestyleImg from "../assets/products/blog-lifestyle.jpg";

export default function Blog() {
  const posts = useMemo(
    () => [
      {
        id: "bienvenida",
        titulo: "Bienvenida a Açai Love 💜",
        fecha: "2026-02-06",
        categoria: "Açai Love",
        lectura: "2 min",
        imagen: lifestyleImg,
        resumen:
          "Te cuento cómo nació esta idea y por qué para mí el açaí es mucho más que un bowl.",
        contenido: [
          "Hola 🤍 Soy la persona detrás de Açai Love. Tengo 22 años y esta marca empezó como una idea que me acompañaba desde los 17.",
          "Siempre he tenido ilusión por emprender algo que conectara conmigo: algo saludable, bonito y cercano, sin complicaciones.",
          "Con el tiempo descubrí el açaí y me enamoró: es fresco, está buenísimo y lo puedes combinar de mil maneras.",
          "Açai Love nace para que puedas probarlo fácil: bowls ricos, equilibrados y hechos con cariño.",
          "Si es tu primera vez, empieza por un clásico con fruta + granola… y luego ya te vuelves creativo 😄",
        ],
      },
      {
        id: "elige-tu-bowl",
        titulo: "Cómo elegir tu bowl ideal (sin volverte loco/a)",
        fecha: "2026-02-06",
        categoria: "Bienestar",
        lectura: "3 min",
        imagen: postImg1,
        resumen:
          "Guía rápida para acertar según tu día: más ligero, más saciante o más fresquito.",
        contenido: [
          "El truco para acertar con tu bowl es pensar en lo que te apetece hoy: ¿algo ligero o algo que te aguante toda la mañana?",
          "Si quieres más saciedad: fruta + granola + un topping tipo crema de cacahuete (poquito).",
          "Si lo quieres más fresquito: fruta + coco + un toque de miel.",
          "Si entrenas: combina fruta + granola (y si ofreces proteína, añade un extra).",
          "Y lo más importante: que te guste. Aquí no hay reglas perfectas 😌",
        ],
      },
      {
        id: "ingredientes",
        titulo: "Nuestros ingredientes: simple, rico y de calidad",
        fecha: "2026-02-06",
        categoria: "Nuestro açaí",
        lectura: "3 min",
        imagen: ingredientsImg,
        resumen:
          "Menos artificios y más sabor: qué buscamos en cada ingrediente para que confíes en lo que comes.",
        contenido: [
          "Para mí la confianza lo es todo: por eso en Açai Love buscamos ingredientes fáciles de entender y que estén buenísimos.",
          "La base de açaí es la protagonista y luego vienen las frutas, la granola y los toppings que hacen cada bowl diferente.",
          "Nos gusta mantenerlo simple: combinaciones equilibradas, sin complicaciones y con opciones para todos los gustos.",
          "Si tienes dudas o alergias, escríbenos por la página de contacto y te ayudamos encantadas 🤍",
        ],
      },
    ],
    []
  );

  const [activeId, setActiveId] = useState(posts[0].id);
  const active = posts.find((p) => p.id === activeId) || posts[0];

  return (
    <main className="lp-wrap">
      <header className="lp-header">
        <h1>Blog</h1>
        <p>
          Un espacio cercano para hablar de açaí, bienestar y todo lo que hay detrás de Açai Love.
        </p>
      </header>

      {/* HERO */}
      <section className="lp-card lp-blog-hero">
        <div className="lp-blog-hero__img">
          <img src={heroImg} alt="Açai Love blog" />
        </div>

        <div className="lp-blog-hero__text">
          <h2>Ideas, inspiración y bienestar 🥣</h2>
          <p>
            Aquí iré subiendo posts cortitos, reales y fáciles de leer.
            Si quieres que hable de algo en concreto, escríbeme.
          </p>

          <div className="lp-actions">
            <Link className="btn btn--primary" to="/contacto">
              Sugerir un tema
            </Link>
            <Link className="btn btn--ghost" to="/productos">
              Ver productos
            </Link>
          </div>
        </div>
      </section>

      {/* GRID: lista + lectura */}
      <section className="lp-blog-grid">
        {/* LISTA */}
        <aside className="lp-card lp-blog-list" aria-label="Lista de artículos">
          <div className="lp-blog-list__head">
            <h2>Artículos</h2>
            <p className="lp-muted">Elige uno para leer</p>
          </div>

          <div className="lp-blog-items">
            {posts.map((p) => (
              <button
                key={p.id}
                type="button"
                className={"lp-blog-item" + (p.id === activeId ? " is-active" : "")}
                onClick={() => setActiveId(p.id)}
              >
                <div className="lp-blog-item__thumb">
                  <img src={p.imagen} alt={p.titulo} />
                </div>

                <div className="lp-blog-item__info">
                  <div className="lp-blog-item__meta">
                    <span className="lp-tag">{p.categoria}</span>
                    <span className="lp-muted">· {p.lectura}</span>
                  </div>

                  <div className="lp-blog-item__title">{p.titulo}</div>
                  <div className="lp-blog-item__desc">{p.resumen}</div>
                </div>
              </button>
            ))}
          </div>

          <div className="lp-divider" />

          <div className="lp-mini">
            <p className="lp-muted">
              ¿Tienes dudas sobre ingredientes o recomendaciones?
            </p>
            <Link className="btn btn--ghost" to="/contacto">
              Contacto
            </Link>
          </div>
        </aside>

        {/* LECTURA */}
        <article className="lp-card lp-blog-read" aria-label="Lectura del artículo">
          <div className="lp-blog-read__head">
            <div className="lp-blog-read__meta">
              <span className="lp-tag">{active.categoria}</span>
              <span className="lp-muted">· {active.lectura} · {active.fecha}</span>
            </div>

            <h2 className="lp-blog-read__title">{active.titulo}</h2>
            <p className="lp-blog-read__summary">{active.resumen}</p>
          </div>

          <div className="lp-divider" />

          <div className="lp-blog-read__img">
            <img src={active.imagen} alt={active.titulo} />
          </div>

          <div className="lp-blog-read__body">
            {active.contenido.map((t, i) => (
              <p key={i}>{t}</p>
            ))}
          </div>

          <div className="lp-divider" />

          <div className="lp-blog-read__cta">
            <div>
              <h3>¿Lo pruebas hoy? 💜</h3>
              <p className="lp-muted">Mira los bowls disponibles y elige tu favorito.</p>
            </div>
            <Link className="btn btn--primary" to="/productos">
              Ver productos
            </Link>
          </div>
        </article>
      </section>
    </main>
  );
}
