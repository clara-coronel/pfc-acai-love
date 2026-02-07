import { useEffect, useState } from "react";
import http from "../api/http";
import ProtectedRoute from "../components/ProtectedRoute";
import { useAuth } from "../auth/AuthContext";

function OrdersInner() {
  const { user } = useAuth();

  const [orders, setOrders] = useState([]);
  const [msg, setMsg] = useState("");
  const [loading, setLoading] = useState(true);
  const [editingOrderId, setEditingOrderId] = useState(null);

  // Cargar pedidos
  const load = async () => {
    setLoading(true);
    try {
      const { data } = await http.get("/pedidos");

      const filtered =
        user?.rol === "Administrador"
          ? data.pedidos || []
          : (data.pedidos || []).filter(
              (o) => o.userId === user._id || o.userId?._id === user._id
            );

      setOrders(filtered);
    } catch {
      setMsg("Error cargando pedidos");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  // Guardar cambios (PUT)
  const guardarPedido = async (pedido) => {
    try {
      await http.put(`/pedidos/${pedido._id}`, {
        direccion: pedido.direccion,
        notas: pedido.notas,
        estado: pedido.estado,
      });
      setMsg("Pedido actualizado ✅");
      load();
    } catch {
      setMsg("Error guardando pedido");
    }
  };

  // Cancelar pedido (usuario)
  const cancelarPedido = async (id) => {
    try {
      await http.put(`/pedidos/${id}`, { estado: "Cancelado" });
      load();
    } catch {
      setMsg("Error cancelando pedido");
    }
  };

  // Eliminar pedido (solo admin)
  const eliminarPedido = async (id) => {
    try {
      await http.delete(`/pedidos/${id}`);
      load();
    } catch {
      setMsg("Error eliminando pedido");
    }
  };

  const getNombreUsuario = (userId) => {
    if (!userId) return "-";
    if (typeof userId === "object") return userId.nombre || userId._id;
    return userId;
  };

  if (loading) return <div className="container">Cargando...</div>;

  return (
    <div className="container">
      <h1>Pedidos</h1>
      {msg && <div className="notice">{msg}</div>}

      {orders.length === 0 && <p>No hay pedidos.</p>}

      <div className="grid2">
        {orders.map((o) => {
          const isAdmin = user?.rol === "Administrador";
          const isOwner =
            (o.userId &&
              typeof o.userId === "object" &&
              o.userId._id === user?._id) ||
            o.userId === user?._id;

          const canEdit = isAdmin || isOwner;
          const isEditing = editingOrderId === o._id;

          return (
            <div key={o._id} className="card">
              <div className="card__body">
                <h3>Pedido #{o._id.slice(-6)}</h3>

                <p>
                  <strong>Usuario:</strong> {getNombreUsuario(o.userId)}
                </p>

                <p>
                  <strong>Estado:</strong>{" "}
                  {isAdmin && isEditing ? (
                    <select
                      value={o.estado || "Pendiente"}
                      onChange={(e) =>
                        setOrders((prev) =>
                          prev.map((pd) =>
                            pd._id === o._id
                              ? { ...pd, estado: e.target.value }
                              : pd
                          )
                        )
                      }
                    >
                      <option>Pendiente</option>
                      <option>Enviado</option>
                      <option>Cancelado</option>
                    </select>
                  ) : (
                    <span>{o.estado}</span>
                  )}
                </p>

                <p>
                  <strong>Dirección:</strong>{" "}
                  {isEditing ? (
                    <input
                      value={o.direccion || ""}
                      onChange={(e) =>
                        setOrders((prev) =>
                          prev.map((pd) =>
                            pd._id === o._id
                              ? { ...pd, direccion: e.target.value }
                              : pd
                          )
                        )
                      }
                    />
                  ) : (
                    <span>{o.direccion || "-"}</span>
                  )}
                </p>

                <p>
                  <strong>Notas:</strong>{" "}
                  {isEditing ? (
                    <input
                      value={o.notas || ""}
                      onChange={(e) =>
                        setOrders((prev) =>
                          prev.map((pd) =>
                            pd._id === o._id
                              ? { ...pd, notas: e.target.value }
                              : pd
                          )
                        )
                      }
                    />
                  ) : (
                    <span>{o.notas || "-"}</span>
                  )}
                </p>

                {/* ✅ NUEVO: TOTAL */}
                <p>
                  <strong>Total:</strong>{" "}
                  <span>
                    {typeof o.total === "number"
                      ? `${o.total.toFixed(2)}€`
                      : `${Number(o.total || 0).toFixed(2)}€`}
                  </span>
                </p>

                <strong>Items:</strong>
                <ul>
                  {o.items.map((it, i) => (
                    <li key={i}>
                      {it.nombre} x {it.cantidad} — {it.precio}€
                    </li>
                  ))}
                </ul>

                {canEdit && !isEditing && (
                  <button
                    className="btn btn-outline btn--sm"
                    onClick={() => setEditingOrderId(o._id)}
                  >
                    Editar
                  </button>
                )}

                {canEdit && isEditing && (
                  <div style={{ display: "flex", gap: 8, marginTop: 10 }}>
                    <button
                      className="btn btn-primary btn--sm"
                      onClick={() => {
                        guardarPedido(o);
                        setEditingOrderId(null);
                      }}
                    >
                      Guardar
                    </button>

                    <button
                      className="btn btn-outline btn--sm"
                      onClick={() => setEditingOrderId(null)}
                    >
                      Cancelar
                    </button>

                    {isOwner && (
                      <button
                        className="btn btn-outline btn--sm"
                        onClick={() => cancelarPedido(o._id)}
                      >
                        Cancelar pedido
                      </button>
                    )}

                    {isAdmin && (
                      <button
                        className="btn btn-danger btn--sm"
                        onClick={() => eliminarPedido(o._id)}
                      >
                        Eliminar
                      </button>
                    )}
                  </div>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function Orders() {
  return (
    <ProtectedRoute>
      <OrdersInner />
    </ProtectedRoute>
  );
}
