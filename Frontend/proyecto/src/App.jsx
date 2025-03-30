import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import AcaiHome from "./components/Home";
import Pedidos from "./components/Pedidos"; 

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<AcaiHome />} />
        <Route path="/pedidos" element={<Pedidos />} />
      </Routes>
    </Router>
  );
}

export default App;