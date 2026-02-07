import { Link, NavLink } from "react-router-dom";
import { useAuth } from "../auth/AuthContext";
import { useEffect, useState } from "react";
import "./navbar.css";

import logo from "../assets/products/logo-acai-love.png";

export default function Navbar() {
  const { user, logout } = useAuth();
  const [open, setOpen] = useState(false);

  // Cierra el menú si pasas a desktop
  useEffect(() => {
    const onResize = () => {
      if (window.innerWidth > 720) setOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);

  return (
    <header className="nav" id="top">
      <div className="nav__inner">
        {/* BRAND */}
        <Link
          className="brand"
          to="/"
          aria-label="Ir al inicio"
          onClick={() => setOpen(false)}
        >
          <img className="brand__logo" src={logo} alt="Açai Love" />
          <span className="brand__name">Açai Love</span>
        </Link>

        {/* HAMBURGER */}
        <button
          className={`nav__burger ${open ? "is-open" : ""}`}
          onClick={() => setOpen((v) => !v)}
          aria-label="Abrir menú"
          aria-expanded={open}
          aria-controls="nav-links"
          type="button"
        >
          <span />
          <span />
          <span />
        </button>

        {/* MENU (links + actions dentro) */}
        <nav
          id="nav-links"
          className={`nav__links ${open ? "is-open" : ""}`}
          aria-label="Navegación"
        >
          <NavLink
            to="/productos"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              "nav__link" + (isActive ? " is-active" : "")
            }
          >
            Productos
          </NavLink>

          <NavLink
            to="/quienes-somos"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              "nav__link" + (isActive ? " is-active" : "")
            }
          >
            Quiénes somos
          </NavLink>

          <NavLink
            to="/blog"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              "nav__link" + (isActive ? " is-active" : "")
            }
          >
            Blog
          </NavLink>

          <NavLink
            to="/contacto"
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              "nav__link" + (isActive ? " is-active" : "")
            }
          >
            Contacto
          </NavLink>

          {user && user.rol !== "Administrador" && (
            <NavLink
              to="/orders"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "nav__link" + (isActive ? " is-active" : "")
              }
            >
              Mis pedidos
            </NavLink>
          )}

          {user && user.rol === "Administrador" && (
            <NavLink
              to="/admin"
              onClick={() => setOpen(false)}
              className={({ isActive }) =>
                "nav__link" + (isActive ? " is-active" : "")
              }
            >
              Admin
            </NavLink>
          )}

          {/* ACTIONS DENTRO DEL MENÚ (para móvil) */}
          <div className="nav__menuActions">
            {!user ? (
              <>
                <Link
                  className="btn btn--ghost"
                  to="/login"
                  onClick={() => setOpen(false)}
                >
                  Iniciar sesión
                </Link>
                <Link
                  className="btn btn--primary"
                  to="/register"
                  onClick={() => setOpen(false)}
                >
                  Registrarse
                </Link>
              </>
            ) : (
              <>
                <Link
                  to="/orders"
                  className="pill pill--click"
                  onClick={() => setOpen(false)}
                >
                  {user.nombre} · {user.rol}
                </Link>

                <button
                  className="btn btn--danger"
                  onClick={() => {
                    setOpen(false);
                    logout();
                  }}
                  type="button"
                >
                  Salir
                </button>
              </>
            )}
          </div>
        </nav>

        {/* ACTIONS DESKTOP (se oculta en móvil por CSS) */}
        <div className="nav__actions">
          {!user ? (
            <>
              <Link className="btn btn--ghost" to="/login">
                Iniciar sesión
              </Link>
              <Link className="btn btn--primary" to="/register">
                Registrarse
              </Link>
            </>
          ) : (
            <>
              <Link to="/orders" className="pill pill--click">
                {user.nombre} · {user.rol}
              </Link>

              <button className="btn btn--danger" onClick={logout} type="button">
                Salir
              </button>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
