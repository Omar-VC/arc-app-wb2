import './index.css';
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/login.jsx";
import ManagerLogin from "./pages/ManagerLogin.jsx";
import ManagerDashboard from "./pages/ManagerDashboard.jsx";
import RegistroJugador from "./pages/registrojugador.jsx";
import AsignarCuota from "./pages/AsignarCuota.jsx";
import HistorialCuotas from "./pages/HistorialCuotas.jsx"; // <-- agregar import

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/manager-login" element={<ManagerLogin />} />
      <Route path="/manager" element={<ManagerDashboard />} />
      <Route path="/registro-jugador" element={<RegistroJugador />} />
      <Route path="/asignar-cuota/:id" element={<AsignarCuota />} />
      <Route path="/historial/:jugadorId" element={<HistorialCuotas />} /> {/* <-- nueva ruta */}
    </Routes>
  </BrowserRouter>
);
