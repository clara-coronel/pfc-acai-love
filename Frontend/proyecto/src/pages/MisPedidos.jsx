import { useEffect, useState } from "react";
import { useAuth } from "../auth/AuthContext";
import { pedidosAPI } from "../api/pedidos";

export default function Pedidos() {
  const { user, token } = useAuth();
  const [pedidos, setPedidos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [msg, setMsg] = useState("");

  const loadPedidos = async () => {
    setLoading(true);
    try {
      const res = await pedidosAPI.list(token);
      setPedidos(res.data.pedidos || []);
    } catch {
      setMsg("Error cargando pedidos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadPedidos();
  }, []);

  const guardarPedido = async (pedido) => {
    try {
      await pedidosAPI.update(pedido._id, {
        direccion: pedido.direccion,
        notas: pedido.notas,
        estado: pedido.estado,
      }, token);
      setMsg("Pedido actualizado ✅");
      loadPedidos();
    } catch {
      setMsg("Error guardando pedido");
    }
  };

  const cancelarPedido = async (id) => {
    try {
      await pedidosAPI.update(id, { estado: "CANCELADO" }, token);
      loadPedidos();
    } catch {
      setMsg("Error cancelando pedido");
    }
  };

  const eliminarPedido = async (id) => {
    try {
      await pedidosAPI.remove(id, token);
      loadPedidos();
    } catch {
      setMsg("Error eliminando pedido");
    }
  };

  const getNombreUsuario = (userId) => {
    if (!userId) return "-";
    if (typeof userId === "object" && userId !== null)
      return userId.nombre || userId._id || "-";
    return userId;
  };

  if (loading) return <main className="container">Cargando...</main>;

  return (
    <main className="container">
      <h1>Pedidos</h1>
      {msg && <p>{msg}</p>}

      {pedidos.length === 0 && <p>No hay pedidos.</p>}

      {pedidos.map((p) => {
        const isAdmin = user?.rol === "Administrador";
        const isOwner =
          (p.userId && typeof p.userId === "object" && p.userId._id === user?._id) ||
          p.userId === user?._id;

        const canEdit = isAdmin || isOwner;

        // Usuario normal solo ve sus propios pedidos
        if (!canEdit && !isAdmin) return null;

        return (
          <div
            key={p._id}
            className="card"
            style={{ marginBottom: 16, padding: 16, borderRadius: 8, border: "1px solid #ccc" }}
          >
            <div style={{ display: "flex", justifyContent: "space-between" }}>
              <strong>Pedido #{p._id.slice(-6)}</strong>
              <span className="badge">{p.estado}</span>
            </div>

            <p><strong>Usuario:</strong> {getNombreUsuario(p.userId)}</p>

            <p>
              <strong>Estado:</strong>{" "}
              {isAdmin ? (
                <select
                  value={p.estado || "Pendiente"}
                  onChange={(e) =>
                    setPedidos((prev) =>
                      prev.map((pd) =>
                        pd._id === p._id ? { ...pd, estado: e.target.value } : pd
                      )
                    )
                  }
                >
                  <option>Pendiente</option>
                  <option>En preparación</option>
                  <option>Enviado</option>
                  <option>Cancelado</option>
                </select>
              ) : (
                <span>{p.estado}</span>
              )}
            </p>

            <p>
              <strong>Dirección:</strong>{" "}
              {canEdit ? (
                <input
                  value={p.direccion || ""}
                  onChange={(e) =>
                    setPedidos((prev) =>
                      prev.map((pd) =>
                        pd._id === p._id ? { ...pd, direccion: e.target.value } : pd
                      )
                    )
                  }
                  style={{ width: "100%", padding: 4 }}
                />
              ) : (
                <span>{p.direccion || "-"}</span>
              )}
            </p>

            <p>
              <strong>Notas:</strong>{" "}
              {canEdit ? (
                <input
                  value={p.notas || ""}
                  onChange={(e) =>
                    setPedidos((prev) =>
                      prev.map((pd) =>
                        pd._id === p._id ? { ...pd, notas: e.target.value } : pd
                      )
                    )
                  }
                  style={{ width: "100%", padding: 4 }}
                />
              ) : (
                <span>{p.notas || "-"}</span>
              )}
            </p>

            <strong>Items:</strong>
            <ul>
              {p.items.map((it, i) => (
                <li key={i}>
                  {it.nombre} x {it.cantidad} — {it.precio}€
                </li>
              ))}
            </ul>

            {canEdit && (
              <div style={{ display: "flex", gap: 8, marginTop: 8 }}>
                {isOwner && (
                  <button className="btn btn-outline" onClick={() => cancelarPedido(p._id)}>
                    Cancelar
                  </button>
                )}
                {isOwner && (
                  <button className="btn btn-outline" onClick={() => eliminarPedido(p._id)}>
                    Eliminar
                  </button>
                )}
                <button className="btn btn-primary" onClick={() => guardarPedido(p)}>
                  Guardar cambios
                </button>
              </div>
            )}
          </div>
        );
      })}
    </main>
  );
}
