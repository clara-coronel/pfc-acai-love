import { useMemo, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import "./auth.css";

const SPECIALS = `! @ # $ % ^ & * ( ) - _ = + [ ] { } \\ | ; : ' " , . < > / ? ~ \``;

function isValidEmail(email) {
  // simple y suficiente para front
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim());
}

function cleanName(name) {
  return name.replace(/\s+/g, " ").trim();
}

function isNameValid(name) {
  const n = cleanName(name);
  // mínimo 2 letras, permite acentos y espacios
  const hasMin = n.length >= 2;
  const onlyLettersSpaces = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/.test(n);
  // evita nombres tipo "rrr" o "ppp" (todas iguales)
  const notAllSame = !/^([A-Za-zÁÉÍÓÚÜÑáéíóúüñ])\1+$/.test(n.replace(/\s/g, ""));
  return hasMin && onlyLettersSpaces && notAllSame;
}

function passwordChecks(pw) {
  const s = pw || "";
  return {
    minLen: s.length >= 8,
    hasLetter: /[A-Za-zÁÉÍÓÚÜÑáéíóúüñ]/.test(s),
    hasNumber: /\d/.test(s),
    hasSpecial: /[!@#$%^&*()\-_=+\[\]{}\\|;:'",.<>\/?~`]/.test(s),
  };
}

export default function Register() {
  const { register } = useAuth();
  const nav = useNavigate();

  const [nombre, setNombre] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [password2, setPassword2] = useState("");

  const [touched, setTouched] = useState({
    nombre: false,
    email: false,
    password: false,
    password2: false,
  });

  const [err, setErr] = useState("");

  const nombreOk = useMemo(() => isNameValid(nombre), [nombre]);
  const emailOk = useMemo(() => isValidEmail(email), [email]);
  const pw = useMemo(() => passwordChecks(password), [password]);
  const pwOk = pw.minLen && pw.hasLetter && pw.hasNumber && pw.hasSpecial;
  const pw2Ok = password2.length > 0 && password2 === password;

  const canSubmit = nombreOk && emailOk && pwOk && pw2Ok;

  const submit = async (e) => {
    e.preventDefault();
    setErr("");

    // marca todo como tocado para mostrar avisos
    setTouched({ nombre: true, email: true, password: true, password2: true });

    if (!canSubmit) return;

    try {
      await register(cleanName(nombre), email.trim(), password);
      nav("/"); // como lo tenías
    } catch (e2) {
      setErr(e2?.response?.data?.message || "Error registrando");
    }
  };

  return (
    <div className="authPage">
      <div className="authCard">
        <h1>Crear cuenta</h1>

        {err && <div className="notice notice--error">{err}</div>}

        <form onSubmit={submit} className="form" noValidate>
          {/* NOMBRE */}
          <div className="field">
            <label className="label">Nombre</label>
            <input
              className={"input" + (touched.nombre && !nombreOk ? " input--bad" : "")}
              placeholder="Ej: Clara Coronel"
              value={nombre}
              onChange={(e) => setNombre(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, nombre: true }))}
              autoComplete="name"
            />
            {touched.nombre && !nombreOk && (
              <p className="help help--bad">
                Escribe un nombre real (mín. 2 letras). Evita “rrr/ppp” y caracteres raros.
              </p>
            )}
          </div>

          {/* EMAIL */}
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
                El email debe tener <b>@</b> y un dominio válido (por ejemplo: <b>.com</b>, <b>.es</b>).
              </p>
            )}
          </div>

          {/* PASSWORD */}
          <div className="field">
            <label className="label">Contraseña</label>
            <input
              className={"input" + (touched.password && !pwOk ? " input--bad" : "")}
              type="password"
              placeholder="Mínimo 8 caracteres"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, password: true }))}
              autoComplete="new-password"
            />

            <div className="pwRules">
              <Rule ok={pw.minLen} text="Mínimo 8 caracteres" />
              <Rule ok={pw.hasLetter} text="Al menos 1 letra" />
              <Rule ok={pw.hasNumber} text="Al menos 1 número" />
              <Rule ok={pw.hasSpecial} text="Al menos 1 carácter especial" />
            </div>

            {touched.password && !pw.hasSpecial && (
              <p className="help">
                Caracteres especiales válidos: <span className="mono">{SPECIALS}</span>
              </p>
            )}
          </div>

          {/* PASSWORD CONFIRM */}
          <div className="field">
            <label className="label">Repite la contraseña</label>
            <input
              className={"input" + (touched.password2 && !pw2Ok ? " input--bad" : "")}
              type="password"
              placeholder="Repite tu contraseña"
              value={password2}
              onChange={(e) => setPassword2(e.target.value)}
              onBlur={() => setTouched((p) => ({ ...p, password2: true }))}
              autoComplete="new-password"
            />
            {touched.password2 && !pw2Ok && (
              <p className="help help--bad">Las contraseñas no coinciden.</p>
            )}
          </div>

          <button className="btn btn--primary" disabled={!canSubmit}>
            Registrarme
          </button>
        </form>

        <p className="authBottom">
          ¿Ya tienes cuenta? <Link to="/login">Inicia sesión</Link>
        </p>
      </div>
    </div>
  );
}

function Rule({ ok, text }) {
  return (
    <div className={"rule" + (ok ? " rule--ok" : "")}>
      <span className="ruleDot" />
      <span>{text}</span>
    </div>
  );
}
