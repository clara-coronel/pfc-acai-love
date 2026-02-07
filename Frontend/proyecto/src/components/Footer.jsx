import "./footer.css";
import logo from "../assets/products/logo-acai-love.png";
import { Link } from "react-router-dom"; // ✅ AÑADIR

export default function Footer() {
  return (
    <footer className="ft">
      <div className="ft-container">

        {/* INFO */}
        <div className="ft-col">
          <h4>Información</h4>

          {/* ✅ Enlaces internos con Link */}
          <Link to="/contacto">Contacto</Link>
          <Link to="/preguntas-frecuentes">Preguntas frecuentes</Link>
          <Link to="/politica-de-privacidad">Política de privacidad</Link>
        </div>

        {/* LOGO */}
        <div className="ft-center">
          <img src={logo} alt="Açai Love" className="ft-logo" />
          <p className="ft-claim">
            Healthy bowls • Fresh toppings • Love
          </p>
        </div>

        {/* SOCIAL */}
        <div className="ft-col">
          <h4>Síguenos</h4>

          <div className="ft-socials">
            {/* Instagram */}
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
            >
              <InstagramIcon />
            </a>

            {/* TikTok */}
            <a
              href="https://www.tiktok.com/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="TikTok"
            >
              <TikTokIcon />
            </a>

            {/* Email */}
            <a href="mailto:info@acailove.com" aria-label="Email">
              <MailIcon />
            </a>

            {/* Ubicación */}
            <a
              href="https://maps.google.com"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Ubicación"
            >
              <MapIcon />
            </a>
          </div>

          <div className="ft-legal">
            <strong>Açai Love</strong>
            <p>Avenida Constitución 123, Villena - Alicante</p>
            <p>NIF: 123456789</p>
          </div>
        </div>

      </div>

      <div className="ft-bottom">
        © {new Date().getFullYear()} Açai Love. All rights reserved.
      </div>
    </footer>
  );
}

/* ================= ICONOS SVG ================= */

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <rect x="2" y="2" width="20" height="20" rx="6" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17" cy="7" r="1.2" />
    </svg>
  );
}

function TikTokIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M14 3c1 2 3 3 5 3v3c-2 0-4-1-5-2v7a5 5 0 1 1-4-4v3a2 2 0 1 0 1 2V3h3z"/>
    </svg>
  );
}

function MailIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="M3 7l9 6 9-6" />
    </svg>
  );
}

function MapIcon() {
  return (
    <svg viewBox="0 0 24 24">
      <path d="M12 3a6 6 0 0 0-6 6c0 4.5 6 12 6 12s6-7.5 6-12a6 6 0 0 0-6-6z"/>
      <circle cx="12" cy="9" r="2.5"/>
    </svg>
  );
}
