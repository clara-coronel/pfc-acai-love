import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "./auth/AuthContext";
import ScrollToTop from "./components/ScrollToTop";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

// ✅ LANDING
import Inicio from "./pages/Inicio";

// ✅ PRODUCTOS
import Productos from "./pages/Productos.jsx";
import FinalizarCompra from "./pages/FinalizarCompra";
import Contacto from "./pages/Contacto";
import PreguntasFrecuentes from "./pages/PreguntasFrecuentes";
import PoliticaPrivacidad from "./pages/PoliticaPrivacidad";

// ✅ NUEVAS PÁGINAS
import QuienesSomos from "./pages/QuienesSomos";
import Blog from "./pages/Blog";

import Login from "./pages/Login";
import Register from "./pages/Register";
import Orders from "./pages/Orders";
import Admin from "./pages/Admin.jsx";


// 🔐 Ruta privada
function PrivateRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />;
  return children;
}

// 🔐 Ruta admin
function AdminRoute({ user, children }) {
  if (!user) return <Navigate to="/login" replace />;
  if (user.rol !== "Administrador") return <Navigate to="/" replace />;
  return children;
}

export default function App() {
  const { user } = useAuth();
  const location = useLocation();

  const hideLayout =
    location.pathname === "/login" ||
    location.pathname === "/register";

  return (
    <>
      {!hideLayout && <Navbar />}

      <ScrollToTop />

      <Routes>
        {/* 🌍 PÚBLICO */}
        <Route path="/" element={<Inicio />} />
        <Route path="/productos" element={<Productos />} />

        {/* ✅ NUEVAS RUTAS */}
        <Route path="/quienes-somos" element={<QuienesSomos />} />
        <Route path="/blog" element={<Blog />} />

        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* ℹ️ INFO */}
        <Route path="/contacto" element={<Contacto />} />
        <Route path="/preguntas-frecuentes" element={<PreguntasFrecuentes />} />
        <Route path="/politica-de-privacidad" element={<PoliticaPrivacidad />} />
        <Route path="/finalizar-compra" element={<FinalizarCompra />} />

        {/* 👤 PRIVADO */}
        <Route
          path="/orders"
          element={
            <PrivateRoute user={user}>
              <Orders />
            </PrivateRoute>
          }
        />

        {/* 🛠️ ADMIN */}
        <Route
          path="/admin"
          element={
            <AdminRoute user={user}>
              <Admin />
            </AdminRoute>
          }
        />

        {/* ❌ 404 */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {!hideLayout && <Footer />}
    </>
  );
}
