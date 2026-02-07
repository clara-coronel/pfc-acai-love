import { useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./auth.css";

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

export default function Login() {
  const { login } = useAuth();
  const nav = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [touched, setTouched] = useState({ email: false, password: false });

  const emailOk = isValidEmail(email);
  const pwOk = password.length >= 1;

  const submit = async (e) => {
    e.preventDefault();
    setErr("");
    setTouched({ email: true, password: true });

    if (!emailOk || !pwOk) return;

    try {
      await login(email.trim(), password);
      nav("/");
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Error en login");
    }
  };

  return (
    <div className="authPage">
      <div className="authCard">
        <h1>Iniciar sesión</h1>
        {err && <div className="notice notice--error">{err}</div>}

        <form onSubmit={submit} className="form" noValidate>
          <div className="field">
            <label className="label">Email</label>
            <input
              className={"input" + (touched.email && !emailOk ? " input--bad" : "")}
              placeholder="ejemplo@gmail.com"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, email: true }))}
              autoComplete="email"
              inputMode="email"
            />
            {touched.email && !emailOk && (
              <p className="help help--bad">
                Introduce un email válido (con <b>@</b> y dominio).
              </p>
            )}
          </div>

          <div className="field">
            <label className="label">Contraseña</label>
            <input
              className={"input" + (touched.password && !pwOk ? " input--bad" : "")}
              type="password"
              placeholder="Tu contraseña"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, password: true }))}
              autoComplete="current-password"
            />
            {touched.password && !pwOk && (
              <p className="help help--bad">La contraseña es obligatoria.</p>
            )}
          </div>

          <button className="btn btn--primary" disabled={!emailOk || !pwOk}>
            Entrar
          </button>
        </form>

        <p className="authBottom">
          ¿No tienes cuenta? <Link to="/register">Regístrate</Link>
        </p>
      </div>
    </div>
  );
}
