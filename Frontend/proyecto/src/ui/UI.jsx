import { useState } from "react";
import http from "../api/http";

export default function UI() {
  const [email, setEmail] = useState("clara@acailove.com");
  const [password, setPassword] = useState("Clara123!");
  const [msg, setMsg] = useState("");
  const [token, setToken] = useState(localStorage.getItem("token") || "");

  const doLogin = async () => {
    setMsg("");
    try {
      const { data } = await http.post("/users/login", { email, password });
      const t = data?.token || data?.jwt || data?.accessToken;
      if (!t) return setMsg("No llegó token");

      localStorage.setItem("token", t);
      setToken(t);
      setMsg("Login OK ✅ Token guardado");
    } catch (e) {
      setMsg(e?.response?.data?.message || "Login error");
    }
  };

  const logout = () => {
    localStorage.removeItem("token");
    setToken("");
    setMsg("Logout ✅");
  };

  const testMe = async () => {
    setMsg("");
    try {
      const { data } = await http.get("/users/me");
      setMsg("ME ✅ " + JSON.stringify(data));
    } catch (e) {
      setMsg(e?.response?.data?.message || "Error /users/me");
    }
  };

  return (
    <div style={{ padding: 16, borderBottom: "1px solid #eee" }}>
      <h3>Auth</h3>

      <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
        <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder="email" />
        <input
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="password"
        />
        <button onClick={doLogin}>Login</button>
        <button onClick={testMe} disabled={!token}>Test /users/me</button>
        <button onClick={logout} disabled={!token}>Logout</button>
      </div>

      <p style={{ marginTop: 10, fontSize: 12 }}>
        Token: {token ? token.slice(0, 25) + "..." : "(vacío)"}
      </p>

      {msg && <p>{msg}</p>}
    </div>
  );
}
