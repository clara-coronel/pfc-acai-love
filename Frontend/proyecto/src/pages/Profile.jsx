import { useState } from "react";
import http from "../api/http";
import { useAuth } from "../auth/AuthContext";

export default function Profile() {
  const { user, refreshMe } = useAuth(); // si no tienes refreshMe te digo abajo cómo añadirlo
  const [nombre, setNombre] = useState(user?.nombre || "");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");

  const guardar = async () => {
    setMsg("");
    try {
      await http.put("/users/me", {
        nombre: nombre?.trim() || undefined,
        password: password?.trim() || undefined,
      });
      setPassword("");
      setMsg("✅ Perfil actualizado");
      if (refreshMe) await refreshMe();
    } catch (e) {
      setMsg(e?.response?.data?.message || "Error actualizando perfil");
    }
  };

  return (
    <div className="container">
      <div className="hero">
        <h1>Mi perfil</h1>
        <p className="muted">Cambia tu nombre o contraseña cuando quieras.</p>
      </div>

      {msg && <div className="notice">{msg}</div>}

      <div className="card" style={{ padding: 18 }}>
        <div className="grid" style={{ gridTemplateColumns: "1fr 1fr", gap: 12 }}>
          <div>
            <label className="muted">Nombre</label>
            <input className="input" value={nombre} onChange={(e) => setNombre(e.target.value)} />
          </div>

          <div>
            <label className="muted">Nueva contraseña</label>
            <input
              className="input"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="(opcional)"
            />
          </div>
        </div>

        <div style={{ marginTop: 12 }}>
          <button className="btn btn--primary" onClick={guardar}>
            Guardar cambios
          </button>
        </div>
      </div>
    </div>
  );
}
