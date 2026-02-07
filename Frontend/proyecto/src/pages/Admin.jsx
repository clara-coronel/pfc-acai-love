import { useEffect, useMemo, useState } from "react";
import {
  adminGetUsers, adminCreateUser, adminUpdateUser, adminDeleteUser,
  adminGetProducts, adminCreateProduct, adminUpdateProduct, adminDeleteProduct,
  adminGetPedidos, adminUpdatePedido, adminDeletePedido,
} from "../api/admin.api";
import { useAuth } from "../auth/AuthContext";
import "./admin.css";

const TABS = ["Usuarios", "Productos", "Pedidos"];

// =========================
// VALIDACIONES (igual que Register)
// =========================
const SPECIALS = `! @ # $ % ^ & * ( ) - _ = + [ ] { } \\ | ; : ' " , . < > / ? ~ \``;

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test((email || "").trim());
}
function cleanName(name) {
  return (name || "").replace(/\s+/g, " ").trim();
}
function isNameValid(name) {
  const n = cleanName(name);
  const hasMin = n.length >= 2;
  const onlyLettersSpaces = /^[A-Za-zÁÉÍÓÚÜÑáéíóúüñ\s]+$/.test(n);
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

export default function Admin() {
  // =========================
  // AUTH / PERMISOS
  // =========================
  const { user } = useAuth();
  const isAdmin = user?.rol === "Administrador";

  // =========================
  // ESTADOS GENERALES
  // =========================
  const [tab, setTab] = useState("Usuarios");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // =========================
  // TOAST
  // =========================
  const [toast, setToast] = useState({ show: false, type: "success", title: "", message: "" });

  const showToast = (type, title, message = "") => {
    setToast({ show: true, type, title, message });
    window.clearTimeout(showToast._t);
    showToast._t = window.setTimeout(() => {
      setToast((t) => ({ ...t, show: false }));
    }, 2600);
  };
  const closeToast = () => setToast((t) => ({ ...t, show: false }));

  // =========================
  // DATA
  // =========================
  const [users, setUsers] = useState([]);
  const [products, setProducts] = useState([]);
  const [pedidos, setPedidos] = useState([]);

  // =========================
  // FORMS (CREATE)
  // =========================
  const [userForm, setUserForm] = useState({ nombre: "", email: "", password: "", rol: "Usuario" });
  const [productForm, setProductForm] = useState({ nombre: "", descripcion: "", precio: "", disponible: true, imagen: "" });

  // ✅ mostrar/ocultar formulario productos
  const [showProductForm, setShowProductForm] = useState(false);

  // ✅ NUEVO: mostrar/ocultar formulario usuarios (como productos)
  const [showUserForm, setShowUserForm] = useState(false);

  // =========================
  // VALIDACIONES CREATE USER (como Register)
  // =========================
  const [touchedUser, setTouchedUser] = useState({
    nombre: false,
    email: false,
    password: false,
  });

  const nombreOk = useMemo(() => isNameValid(userForm.nombre), [userForm.nombre]);
  const emailOk = useMemo(() => isValidEmail(userForm.email), [userForm.email]);
  const pw = useMemo(() => passwordChecks(userForm.password), [userForm.password]);
  const pwOk = pw.minLen && pw.hasLetter && pw.hasNumber && pw.hasSpecial;

  const canSaveUser = nombreOk && emailOk && pwOk;

  // =========================
  // EDICIÓN INLINE
  // =========================
  const [editingUser, setEditingUser] = useState(null);
  const [editingProduct, setEditingProduct] = useState(null);
  const [editingPedido, setEditingPedido] = useState(null);

  // =========================
  // CONFIRMAR ELIMINACIÓN
  // =========================
  const [deleteConfirm, setDeleteConfirm] = useState({ type: "", id: null });

  // =========================
  // VALIDACIONES PRODUCTOS
  // =========================
  const canSaveProduct = productForm.nombre && productForm.precio !== "";

  // =========================
  // ✅ HELPERS PEDIDOS (NUEVO)
  // =========================
  const normalizeProductId = (val) => {
    if (!val) return "";
    if (typeof val === "object") return val._id || "";
    return String(val);
  };

  const getProductNameFromList = (id) => {
    const pid = String(id || "");
    const found = (products || []).find((x) => String(x._id) === pid);
    return found?.nombre || "";
  };

  const getProductPriceFromList = (id) => {
    const pid = String(id || "");
    const found = (products || []).find((x) => String(x._id) === pid);
    return Number(found?.precio || 0);
  };

  // =========================
  // LOAD ALL
  // =========================
  const loadAll = async () => {
    setError("");
    setLoading(true);
    try {
      const [u, p, ped] = await Promise.all([
        adminGetUsers(),
        adminGetProducts(),
        adminGetPedidos(),
      ]);
      setUsers(u.data.users || u.data.usuarios || u.data || []);
      setProducts(p.data.productos || p.data.products || p.data || []);
      setPedidos(ped.data.pedidos || ped.data || []);
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error cargando admin";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadAll(); }, []);

  // ==========================================================
  // ========================= USERS CRUD ======================
  // ==========================================================
  const onCreateUser = async () => {
    setError("");
    setTouchedUser({ nombre: true, email: true, password: true });
    if (!canSaveUser) return;

    setLoading(true);
    try {
      const payload = {
        ...userForm,
        nombre: cleanName(userForm.nombre),
        email: (userForm.email || "").trim(),
      };

      await adminCreateUser(payload);

      setUserForm({ nombre: "", email: "", password: "", rol: "Usuario" });
      setTouchedUser({ nombre: false, email: false, password: false });

      await loadAll();
      showToast("success", "Usuario creado ✅", "Se ha guardado correctamente.");

      // ✅ cerrar formulario al crear
      setShowUserForm(false);
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error creando usuario";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  const onUpdateUser = async (id, patch) => {
    setError(""); setLoading(true);
    try {
      await adminUpdateUser(id, patch);
      await loadAll();
      setEditingUser(null);
      showToast("success", "Usuario actualizado ✅", "Cambios guardados.");
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error actualizando usuario";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  const onDeleteUser = async (id) => {
    setError(""); setLoading(true);
    try {
      await adminDeleteUser(id);
      await loadAll();
      setDeleteConfirm({ type: "", id: null });
      showToast("success", "Usuario eliminado ✅", "Se ha eliminado correctamente.");
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error eliminando usuario";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // ======================= PRODUCTS CRUD =====================
  // ==========================================================
  const onCreateProduct = async () => {
    setError(""); setLoading(true);
    try {
      const payload = {
        nombre: productForm.nombre || "",
        descripcion: productForm.descripcion || "",
        precio: Number(productForm.precio) || 0,
        disponible: !!productForm.disponible,
        imagen: productForm.imagen || "",
      };

      await adminCreateProduct(payload);

      setProductForm({ nombre: "", descripcion: "", precio: "", disponible: true, imagen: "" });
      await loadAll();

      showToast("success", "Producto creado ✅", "Se ha guardado correctamente.");
      setShowProductForm(false);
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error creando producto";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  const onUpdateProduct = async (id, patch) => {
    setError(""); setLoading(true);
    try {
      await adminUpdateProduct(id, patch);
      await loadAll();
      setEditingProduct(null);
      showToast("success", "Producto actualizado ✅", "Cambios guardados.");
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error actualizando producto";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  const onDeleteProduct = async (id) => {
    setError(""); setLoading(true);
    try {
      await adminDeleteProduct(id);
      await loadAll();
      setDeleteConfirm({ type: "", id: null });
      showToast("success", "Producto eliminado ✅", "Se ha eliminado correctamente.");
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error eliminando producto";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // ======================== PEDIDOS CRUD =====================
  // ==========================================================
  const onUpdatePedido = async (id, patch) => {
    setError(""); setLoading(true);
    try {
      await adminUpdatePedido(id, patch);
      await loadAll();
      setEditingPedido(null);
      showToast("success", "Pedido actualizado ✅", "Cambios guardados.");
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error actualizando pedido";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  const onDeletePedido = async (id) => {
    setError(""); setLoading(true);
    try {
      await adminDeletePedido(id);
      await loadAll();
      setDeleteConfirm({ type: "", id: null });
      showToast("success", "Pedido eliminado ✅", "Se ha eliminado correctamente.");
    } catch (e) {
      const msg = e?.response?.data?.message || e.message || "Error eliminando pedido";
      setError(msg);
      showToast("error", "Ups…", msg);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================================
  // ============================ UI ===========================
  // ==========================================================
  return (
    <div className="adminWrap">

      {/* ========================= TOAST ========================= */}
      {toast.show && (
        <div className={`toast ${toast.type}`} role="status" aria-live="polite">
          <div className="toastIcon">{toast.type === "success" ? "✓" : "!"}</div>
          <div className="toastBody">
            <div className="toastTitle">{toast.title}</div>
            {toast.message && <div className="toastMsg">{toast.message}</div>}
          </div>
          <button className="toastClose" onClick={closeToast} aria-label="Cerrar">×</button>
        </div>
      )}

      {/* ========================= HEADER ========================= */}
      <div className="adminHeader">
        <div>
          <h1>Panel de Administración</h1>
          <p>Gestiona Usuarios, Productos y Pedidos (CRUD).</p>
        </div>

        <div className="adminActions">
          <button className="btn" onClick={loadAll} disabled={loading}>
            Recargar
          </button>
        </div>
      </div>

      {/* ========================= TABS ========================= */}
      <div className="tabs">
        {TABS.map(t => (
          <button
            key={t}
            className={`tab ${tab === t ? "active" : ""}`}
            onClick={() => setTab(t)}
          >
            {t}
          </button>
        ))}
      </div>

      {/* ========================= FEEDBACK ========================= */}
      {error && <div className="alert">{error}</div>}
      {loading && <div className="muted">Cargando…</div>}

      {/* ========================= USUARIOS ========================= */}
      {tab === "Usuarios" && (
        <div className="stack">

          {/* Barra arriba: botón para mostrar/ocultar formulario */}
          {isAdmin && (
            <div className="barTop">
              <button
                className="btnPrimary"
                onClick={() => setShowUserForm(v => !v)}
              >
                {showUserForm ? "Cerrar formulario" : "+ Nuevo usuario"}
              </button>
            </div>
          )}

          {/* Formulario arriba (colapsable) */}
          {isAdmin && showUserForm && (
            <div className="card">
              <h2>Crear usuario</h2>

              <div className="formGrid">
                <label>
                  Nombre
                  <input
                    value={userForm.nombre}
                    onChange={e => setUserForm({ ...userForm, nombre: e.target.value })}
                    onBlur={() => setTouchedUser(p => ({ ...p, nombre: true }))}
                    className={(touchedUser.nombre && !nombreOk) ? "inputBad" : ""}
                    placeholder="Ej: Clara Coronel"
                  />
                  {touchedUser.nombre && !nombreOk && (
                    <small className="helpBad">
                      Escribe un nombre real (mín. 2 letras). Evita “rrr/ppp” y caracteres raros.
                    </small>
                  )}
                </label>

                <label>
                  Email
                  <input
                    value={userForm.email}
                    onChange={e => setUserForm({ ...userForm, email: e.target.value })}
                    onBlur={() => setTouchedUser(p => ({ ...p, email: true }))}
                    className={(touchedUser.email && !emailOk) ? "inputBad" : ""}
                    placeholder="ejemplo@gmail.com"
                    inputMode="email"
                  />
                  {touchedUser.email && !emailOk && (
                    <small className="helpBad">
                      El email debe tener <b>@</b> y un dominio válido (por ejemplo: <b>.com</b>, <b>.es</b>).
                    </small>
                  )}
                </label>

                <label>
                  Password
                  <input
                    type="password"
                    value={userForm.password}
                    onChange={e => setUserForm({ ...userForm, password: e.target.value })}
                    onBlur={() => setTouchedUser(p => ({ ...p, password: true }))}
                    className={(touchedUser.password && !pwOk) ? "inputBad" : ""}
                    placeholder="Mínimo 8 caracteres"
                    autoComplete="new-password"
                  />

                  <div className="pwRules">
                    <div className={"rule" + (pw.minLen ? " ruleOk" : "")}>• Mínimo 8 caracteres</div>
                    <div className={"rule" + (pw.hasLetter ? " ruleOk" : "")}>• Al menos 1 letra</div>
                    <div className={"rule" + (pw.hasNumber ? " ruleOk" : "")}>• Al menos 1 número</div>
                    <div className={"rule" + (pw.hasSpecial ? " ruleOk" : "")}>• Al menos 1 carácter especial</div>
                  </div>

                  {touchedUser.password && !pw.hasSpecial && (
                    <small className="help">
                      Caracteres especiales válidos: <span className="mono">{SPECIALS}</span>
                    </small>
                  )}
                </label>

                <label>
                  Rol
                  <select
                    value={userForm.rol}
                    onChange={e => setUserForm({ ...userForm, rol: e.target.value })}
                  >
                    <option>Usuario</option>
                    <option>Administrador</option>
                    <option>Invitado</option>
                  </select>
                </label>
              </div>

              <button
                className="btnPrimary"
                onClick={onCreateUser}
                disabled={!canSaveUser || loading}
              >
                Crear usuario
              </button>
            </div>
          )}

          {/* Lista abajo */}
          <div className="card">
            <h2>Usuarios</h2>

            <div className="table">
              <div className="row users head">
                <div>Nombre</div>
                <div>Email</div>
                <div>Rol</div>
                <div>Acciones</div>
              </div>

              {users.map(u => {
                const isOwn = u._id === user._id;
                const editing = editingUser === u._id;
                const confirmDelete = deleteConfirm.type === "user" && deleteConfirm.id === u._id;

                return (
                  <div className="row users" key={u._id}>
                    <div className="cellBlock">
                      <span className="cellLabel">Nombre</span>
                      <span className="cellValue">
                        {editing ? (
                          <input
                            value={u.nombre || ""}
                            onChange={e =>
                              setUsers(users.map(usr =>
                                usr._id === u._id ? { ...usr, nombre: e.target.value } : usr
                              ))
                            }
                          />
                        ) : u.nombre}
                      </span>
                    </div>

                    <div className="cellBlock">
                      <span className="cellLabel">Email</span>
                      <span className="cellValue mono">
                        {editing ? (
                          <input
                            value={u.email || ""}
                            onChange={e =>
                              setUsers(users.map(usr =>
                                usr._id === u._id ? { ...usr, email: e.target.value } : usr
                              ))
                            }
                          />
                        ) : u.email}
                      </span>
                    </div>

                    <div className="cellBlock">
                      <span className="cellLabel">Rol</span>
                      <span className="cellValue">
                        {isAdmin ? (
                          editing ? (
                            <select
                              value={u.rol || "Usuario"}
                              onChange={e =>
                                setUsers(users.map(usr =>
                                  usr._id === u._id ? { ...usr, rol: e.target.value } : usr
                                ))
                              }
                            >
                              <option>Usuario</option>
                              <option>Administrador</option>
                              <option>Invitado</option>
                            </select>
                          ) : (
                            u.rol
                          )
                        ) : u.rol}
                      </span>
                    </div>

                    <div className="rowBtns">
                      {(isAdmin || isOwn) && !editing && !confirmDelete && (
                        <button className="btnSm" onClick={() => setEditingUser(u._id)}>Editar</button>
                      )}

                      {editing && (
                        <button
                          className="btnSm"
                          onClick={() => onUpdateUser(u._id, {
                            nombre: u.nombre || "",
                            email: u.email || "",
                            rol: u.rol || "Usuario",
                          })}
                        >
                          Guardar
                        </button>
                      )}

                      {isAdmin && u._id !== user._id && !confirmDelete && (
                        <button
                          className="btnSm danger"
                          onClick={() => setDeleteConfirm({ type: "user", id: u._id })}
                        >
                          Eliminar
                        </button>
                      )}
                      {confirmDelete && (
                        <div className="deleteConfirm">
                          <p>¿Estás seguro de eliminar este usuario?</p>
                          <button className="btnSm danger" onClick={() => onDeleteUser(u._id)}>Sí, eliminar</button>
                          <button className="btnSm" onClick={() => setDeleteConfirm({ type: "", id: null })}>Cancelar</button>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}

              {!users.length && <div className="muted">No hay usuarios.</div>}
            </div>
          </div>
        </div>
      )}

      {/* ========================= PRODUCTOS ========================= */}
      {tab === "Productos" && (
        <div className="stack">

          {isAdmin && (
            <div className="barTop">
              <button
                className="btnPrimary"
                onClick={() => setShowProductForm(v => !v)}
              >
                {showProductForm ? "Cerrar formulario" : "+ Nuevo producto"}
              </button>
            </div>
          )}

          {isAdmin && showProductForm && (
            <div className="card">
              <h2>Crear producto</h2>

              <div className="formGrid">
                <label>
                  Nombre
                  <input
                    value={productForm.nombre}
                    onChange={e => setProductForm({ ...productForm, nombre: e.target.value })}
                  />
                </label>

                <label>
                  Precio
                  <input
                    type="number"
                    value={productForm.precio}
                    onChange={e => setProductForm({ ...productForm, precio: e.target.value })}
                  />
                </label>

                <label>
                  Descripcion
                  <input
                    value={productForm.descripcion}
                    onChange={e => setProductForm({ ...productForm, descripcion: e.target.value })}
                  />
                </label>

                <label>
                  Imagen
                  <input
                    value={productForm.imagen}
                    onChange={e => setProductForm({ ...productForm, imagen: e.target.value })}
                  />
                </label>

                <label className="chk">
                  <input
                    type="checkbox"
                    checked={!!productForm.disponible}
                    onChange={e => setProductForm({ ...productForm, disponible: e.target.checked })}
                  />
                  Disponible
                </label>
              </div>

              <button
                className="btnPrimary"
                onClick={onCreateProduct}
                disabled={!canSaveProduct || loading}
              >
                Crear producto
              </button>
            </div>
          )}

          <div className="card">
            <h2>Productos</h2>

            <div className="table">
              <div className="row products head">
                <div>Nombre</div>
                <div>Precio</div>
                <div>Descripción</div>
                <div>Imagen</div>
                <div>Disponible</div>
                <div>Acciones</div>
              </div>

              {products.map(p => {
                const editing = editingProduct === p._id;
                const confirmDelete = deleteConfirm.type === "product" && deleteConfirm.id === p._id;

                return (
                  <div className="row products" key={p._id}>

                    <div className="cellBlock">
                      <span className="cellLabel">Nombre</span>
                      <span className="cellValue">
                        {editing ? (
                          <input
                            value={p.nombre || ""}
                            onChange={e => setProducts(products.map(prod =>
                              prod._id === p._id ? { ...prod, nombre: e.target.value } : prod
                            ))}
                          />
                        ) : p.nombre}
                      </span>
                    </div>

                    <div className="cellBlock">
                      <span className="cellLabel">Precio</span>
                      <span className="cellValue">
                        {editing ? (
                          <input
                            type="number"
                            value={p.precio || 0}
                            onChange={e => setProducts(products.map(prod =>
                              prod._id === p._id ? { ...prod, precio: e.target.value } : prod
                            ))}
                          />
                        ) : `${p.precio}€`}
                      </span>
                    </div>

                    <div className="cellBlock">
                      <span className="cellLabel">Descripción</span>
                      <span className="cellValue">
                        {editing ? (
                          <input
                            value={p.descripcion || ""}
                            onChange={e => setProducts(products.map(prod =>
                              prod._id === p._id ? { ...prod, descripcion: e.target.value } : prod
                            ))}
                          />
                        ) : p.descripcion}
                      </span>
                    </div>

                    <div className="cellBlock">
                      <span className="cellLabel">Imagen</span>
                      <span className="cellValue mono">
                        {editing ? (
                          <input
                            value={p.imagen || ""}
                            onChange={e => setProducts(products.map(prod =>
                              prod._id === p._id ? { ...prod, imagen: e.target.value } : prod
                            ))}
                          />
                        ) : p.imagen}
                      </span>
                    </div>

                    <div className="cellBlock">
                      <span className="cellLabel">Disponible</span>
                      <span className="cellValue">
                        {editing ? (
                          <select
                            value={String(p.disponible)}
                            onChange={e => setProducts(products.map(prod =>
                              prod._id === p._id ? { ...prod, disponible: e.target.value === "true" } : prod
                            ))}
                          >
                            <option value="true">Sí</option>
                            <option value="false">No</option>
                          </select>
                        ) : (p.disponible ? "Sí" : "No")}
                      </span>
                    </div>

                    <div className="rowBtns">
                      {!editing && isAdmin && !confirmDelete && (
                        <button className="btnSm" onClick={() => setEditingProduct(p._id)}>Editar</button>
                      )}

                      {editing && (
                        <button
                          className="btnSm"
                          onClick={() => onUpdateProduct(p._id, {
                            nombre: p.nombre || "",
                            descripcion: p.descripcion || "",
                            precio: Number(p.precio) || 0,
                            imagen: p.imagen || "",
                            disponible: !!p.disponible
                          })}
                        >
                          Guardar
                        </button>
                      )}

                      {isAdmin && !confirmDelete && (
                        <button className="btnSm danger" onClick={() => setDeleteConfirm({ type: "product", id: p._id })}>
                          Eliminar
                        </button>
                      )}

                      {confirmDelete && (
                        <div className="deleteConfirm">
                          <p>¿Seguro que quieres eliminar este producto?</p>
                          <button className="btnSm danger" onClick={() => onDeleteProduct(p._id)}>Sí, eliminar</button>
                          <button className="btnSm" onClick={() => setDeleteConfirm({ type: "", id: null })}>Cancelar</button>
                        </div>
                      )}
                    </div>

                  </div>
                );
              })}

              {!products.length && <div className="muted">No hay productos.</div>}
            </div>
          </div>
        </div>
      )}

      {/* ========================= PEDIDOS ========================= */}
      {tab === "Pedidos" && (
        <div className="card">
          <h2>Pedidos</h2>

          <div className="table">
            <div className="row pedidos head">
              <div>ID</div>
              <div>Usuario</div>
              <div>Productos</div>
              <div>Estado</div>
              <div>Direccion/Notas</div>
              <div>Total</div>
              <div>Acciones</div>
            </div>


            {pedidos.map(p => {
              const userObj =
                typeof p.userId === "object" && p.userId
                  ? p.userId
                  : { nombre: p.userId || "Desconocido", _id: null };

              const isOwn = userObj._id === user._id;
              const editing = editingPedido === p._id;
              const confirmDelete = deleteConfirm.type === "pedido" && deleteConfirm.id === p._id;

              return (
                <div className="row pedidos" key={p._id}>
                  <div className="cellBlock">
                    <span className="cellLabel">ID</span>
                    <span className="cellValue mono">{p._id.slice(-8)}</span>
                  </div>

                  <div className="cellBlock">
                    <span className="cellLabel">Usuario</span>
                    <span className="cellValue">{userObj.nombre}</span>
                  </div>

                  {/* ✅ PRODUCTOS: editable en modo edición */}
                  <div className="cellBlock">
                    <span className="cellLabel">Productos</span>
                    <span className="cellValue">
                      {p.items ? (
                        <>
                          <ul>
                            {p.items.map((item, idx) => {
                              const pid = normalizeProductId(item.productoId);
                              const displayName = item.nombre || item.productoId?.nombre || getProductNameFromList(pid) || "Producto";

                              return (
                                <li key={item._id || pid || `${p._id}-${idx}`}>
                                  {editing ? (
                                    <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
                                      <select
                                        value={pid}
                                        onChange={(e) => {
                                          const newId = e.target.value;
                                          setPedidos(pedidos.map(pd => {
                                            if (pd._id !== p._id) return pd;

                                            const nextItems = (pd.items || []).map((it, j) => {
                                              if (j !== idx) return it;
                                              const newName = getProductNameFromList(newId);
                                              const newPrice = getProductPriceFromList(newId);
                                              return {
                                                ...it,
                                                productoId: newId,
                                                nombre: newName || it.nombre,
                                                precio: newPrice || it.precio,
                                              };
                                            });

                                            return { ...pd, items: nextItems };
                                          }));
                                        }}
                                      >
                                        <option value="">— Selecciona producto —</option>
                                        {products.map(pr => (
                                          <option key={pr._id} value={pr._id}>
                                            {pr.nombre}
                                          </option>
                                        ))}
                                      </select>

                                      <input
                                        type="number"
                                        min="1"
                                        value={Number(item.cantidad || 1)}
                                        onChange={(e) => {
                                          const qty = Math.max(1, Number(e.target.value || 1));
                                          setPedidos(pedidos.map(pd => {
                                            if (pd._id !== p._id) return pd;
                                            const nextItems = (pd.items || []).map((it, j) =>
                                              j === idx ? { ...it, cantidad: qty } : it
                                            );
                                            return { ...pd, items: nextItems };
                                          }));
                                        }}
                                        style={{ width: 90 }}
                                      />

                                      <button
                                        className="btnSm danger"
                                        type="button"
                                        onClick={() => {
                                          setPedidos(pedidos.map(pd => {
                                            if (pd._id !== p._id) return pd;
                                            const nextItems = (pd.items || []).filter((_, j) => j !== idx);
                                            return { ...pd, items: nextItems };
                                          }));
                                        }}
                                      >
                                        Quitar
                                      </button>
                                    </div>
                                  ) : (
                                    <span>{displayName} x {item.cantidad}</span>
                                  )}
                                </li>
                              );
                            })}
                          </ul>

                          {editing && (
                            <div style={{ marginTop: 8 }}>
                              <button
                                className="btnSm"
                                type="button"
                                onClick={() => {
                                  setPedidos(pedidos.map(pd => {
                                    if (pd._id !== p._id) return pd;
                                    const nextItems = [...(pd.items || [])];
                                    nextItems.push({ productoId: "", nombre: "", precio: 0, cantidad: 1 });
                                    return { ...pd, items: nextItems };
                                  }));
                                }}
                              >
                                + Añadir producto
                              </button>
                            </div>
                          )}
                        </>
                      ) : (
                        <span>No hay productos</span>
                      )}
                    </span>
                  </div>

                  <div className="cellBlock">
                    <span className="cellLabel">Estado</span>
                    <span className="cellValue">
                      {isAdmin ? (
                        editing ? (
                          <select
                            value={p.estado || "Pendiente"}
                            onChange={e =>
                              setPedidos(pedidos.map(pd =>
                                pd._id === p._id ? { ...pd, estado: e.target.value } : pd
                              ))
                            }
                          >
                            <option value="Pendiente">Pendiente</option>
                            <option value="Enviado">Enviado</option>
                            <option value="Cancelado">Cancelado</option>
                          </select>
                        ) : (
                          p.estado
                        )
                      ) : p.estado}
                    </span>
                  </div>

                  <div className="cellBlock">
                    <span className="cellLabel">Dirección/Notas</span>
                    <span className="cellValue">
                      {editing ? (
                        <div className="formGrid">
                          <input
                            placeholder="Dirección"
                            value={p.direccion || ""}
                            onChange={e =>
                              setPedidos(pedidos.map(pd =>
                                pd._id === p._id ? { ...pd, direccion: e.target.value } : pd
                              ))
                            }
                          />
                          <input
                            placeholder="Notas"
                            value={p.notas || ""}
                            onChange={e =>
                              setPedidos(pedidos.map(pd =>
                                pd._id === p._id ? { ...pd, notas: e.target.value } : pd
                              ))
                            }
                          />
                        </div>
                      ) : (
                        <div>{p.direccion || ""} {p.notas || ""}</div>
                      )}
                    </span>
                  </div>

                  <div className="rowBtns">
                    <div className="cellBlock">
                      <span className="cellLabel">Total</span>
                      <span className="cellValue">
                        {typeof p.total === "number"
                          ? `${p.total.toFixed(2)}€`
                          : `${Number(p.total || 0).toFixed(2)}€`}
                      </span>
                    </div>

                    {(isAdmin || isOwn) && !editing && (
                      <button className="btnSm" onClick={() => setEditingPedido(p._id)}>Editar</button>
                    )}

                    {/* ✅ GUARDAR: ahora envía items (productoId + cantidad) */}
                    {editing && (
                      <button
                        className="btnSm"
                        onClick={() => onUpdatePedido(p._id, {
                          direccion: p.direccion || "",
                          notas: p.notas || "",
                          estado: p.estado || "Pendiente",
                          items: (p.items || [])
                            .filter((it) => normalizeProductId(it.productoId))
                            .map((it) => ({
                              productoId: normalizeProductId(it.productoId),
                              cantidad: Number(it.cantidad || 1),
                            })),
                        })}
                      >
                        Guardar
                      </button>
                    )}

                    {isAdmin && !confirmDelete && (
                      <button className="btnSm danger" onClick={() => setDeleteConfirm({ type: "pedido", id: p._id })}>
                        Eliminar
                      </button>
                    )}

                    {confirmDelete && (
                      <div className="deleteConfirm">
                        <p>¿Seguro que quieres eliminar este pedido?</p>
                        <button className="btnSm danger" onClick={() => onDeletePedido(p._id)}>Sí, eliminar</button>
                        <button className="btnSm" onClick={() => setDeleteConfirm({ type: "", id: null })}>Cancelar</button>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}

            {!pedidos.length && <div className="muted">No hay pedidos.</div>}
          </div>
        </div>
      )}

    </div>
  );
}
