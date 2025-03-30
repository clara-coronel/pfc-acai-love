import React from "react";
import { Link } from "react-router-dom";  // Asegúrate de importar Link
import "bootstrap/dist/css/bootstrap.min.css";
import "./AcaiHome.css";

const AcaiHome = () => {
  return (
    <div className="container-fluid bg-light">
      {/* Barra de navegación */}
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container">
          {/* Logo y nombre de la marca dentro de la barra */}
          <a className="navbar-brand d-flex align-items-center" href="#">
            <img src="./LOGO_AÇAI.png" alt="Açai Love Logo" className="logo" />
            <span className="ms-2">Açai Love</span> {/* Nombre de la marca */}
          </a>

          {/* Botón para móviles */}
          <button
            className="navbar-toggler"
            type="button"
            data-bs-toggle="collapse"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-expanded="false"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon"></span>
          </button>

          {/* Elementos de la navegación */}
          <div className="collapse navbar-collapse" id="navbarNav">
            <ul className="navbar-nav ms-auto">
              <li className="nav-item">
                <a className="nav-link" href="#">Inicio</a>
              </li>

              {/* Link para navegar entre páginas */}
              <li className="nav-item">
                <Link className="nav-link" to="/pedidos">Pedidos</Link>
              </li>
              <li className="nav-item">
                <a className="nav-link" href="#">Perfil</a>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      {/* Contenido principal */}
      <main className="container mt-4">
        {/* Sección "Sobre el Açai" */}
        <section id="about" className="text-center">
          <h2 className="text-purple">¿Qué es el Açai?</h2>
          <p className="description">
            El açai es una fruta originaria de la selva amazónica, conocida por su intenso color púrpura y su alto contenido en antioxidantes, vitaminas y minerales. 
            Es considerada un superalimento y se utiliza en batidos, bowls y postres saludables.
          </p>
        </section>

        {/* Beneficios */}
        <section className="benefits-section text-center mt-5">
          <h2 className="text-purple">Beneficios del Açai</h2>
          <div className="row mt-4">
            <div className="col-md-4">
              <div className="card custom-card">
                <div className="card-body">
                  <h5 className="card-title">Alto en Antioxidantes</h5>
                  <p className="card-text">Protege las células y ayuda a mantener una piel saludable.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card custom-card">
                <div className="card-body">
                  <h5 className="card-title">Fuente de Energía</h5>
                  <p className="card-text">Ideal para deportistas y personas activas.</p>
                </div>
              </div>
            </div>
            <div className="col-md-4">
              <div className="card custom-card">
                <div className="card-body">
                  <h5 className="card-title">Favorece la Digestión</h5>
                  <p className="card-text">Contiene fibra que mejora la salud intestinal.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Menú */}
        <section className="mt-5">
          <h2 className="text-center text-purple">Nuestro Menú</h2>

          {/* Menú Brasilero */}
          <div className="menu-item">
            <h3 className="menu-title">Menú Brasilero</h3>
            <p className="menu-description">El auténtico açai con frutas tropicales, miel y granola, servido con toppings variados para un toque brasileño único.</p>
            <div className="row">
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="acai_brasilero.jpg" className="card-img-top" alt="Açai Bowl Brasilero" />
                  <div className="card-body">
                    <h5 className="card-title">Pequeño</h5>
                    <p className="card-text">Perfecto para un antojo rápido.</p>
                    <p className="price">€5.00</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="acai_brasilero.jpg" className="card-img-top" alt="Açai Bowl Brasilero" />
                  <div className="card-body">
                    <h5 className="card-title">Mediano</h5>
                    <p className="card-text">Ideal para una comida ligera y refrescante.</p>
                    <p className="price">€8.00</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="acai_brasilero.jpg" className="card-img-top" alt="Açai Bowl Brasilero" />
                  <div className="card-body">
                    <h5 className="card-title">Grande</h5>
                    <p className="card-text">El tamaño ideal para compartir o para los más hambrientos.</p>
                    <p className="price">€14.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Menú Tropical */}
          <div className="menu-item">
            <h3 className="menu-title">Menú Tropical</h3>
            <p className="menu-description">Un bowl refrescante con açai, piña, mango y coco rallado, servido con topping de semillas y frutas frescas.</p>
            <div className="row">
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="tropical.jpg" className="card-img-top" alt="Açai Bowl Tropical" />
                  <div className="card-body">
                    <h5 className="card-title">Pequeño</h5>
                    <p className="card-text">Una opción ligera para empezar bien el día.</p>
                    <p className="price">€5.50</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="tropical.jpg" className="card-img-top" alt="Açai Bowl Tropical" />
                  <div className="card-body">
                    <h5 className="card-title">Mediano</h5>
                    <p className="card-text">Un tamaño perfecto para disfrutar al mediodía.</p>
                    <p className="price">€8.50</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="./tropical.jpg" className="card-img-top" alt="Açai Bowl Tropical" />
                  <div className="card-body">
                    <h5 className="card-title">Grande</h5>
                    <p className="card-text">Una porción grande para compartir con amigos.</p>
                    <p className="price">€15.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Menú Exótico */}
          <div className="menu-item">
            <h3 className="menu-title">Menú Exótico</h3>
            <p className="menu-description">Una mezcla de açai, frutas exóticas como pitaya y maracuyá, con un toque de miel y almendras caramelizadas.</p>
            <div className="row">
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="./exotico.jpg" className="card-img-top" alt="Açai Bowl Exótico" />
                  <div className="card-body">
                    <h5 className="card-title">Pequeño</h5>
                    <p className="card-text">Un bowl pequeño para un toque exótico.</p>
                    <p className="price">€6.00</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="./exotico.jpg" className="card-img-top" alt="Açai Bowl Exótico" />
                  <div className="card-body">
                    <h5 className="card-title">Mediano</h5>
                    <p className="card-text">Un tamaño mediano para disfrutar al máximo de los sabores.</p>
                    <p className="price">€9.00</p>
                  </div>
                </div>
              </div>
              <div className="col-md-4">
                <div className="card custom-card">
                  <img src="/exotico.jpg" className="card-img-top" alt="Açai Bowl Exótico" />
                  <div className="card-body">
                    <h5 className="card-title">Grande</h5>
                    <p className="card-text">Perfecto para compartir en una reunión o como un festín personal.</p>
                    <p className="price">€16.00</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default AcaiHome;
