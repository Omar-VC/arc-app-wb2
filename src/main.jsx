
import './index.css';
import { createRoot } from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/login.jsx";
import ManagerLogin from "./pages/ManagerLogin.jsx";
import ManagerDashboard from "./pages/ManagerDashboard.jsx";
import RegistroJugador from "./pages/RegistroJugador.jsx";
import AsignarCuota from "./pages/AsignarCuota.jsx";
import VerCuotas from "./pages/VerCuotas.jsx";
import JugadorDashboard from "./pages/JugadorDashboard.jsx";
import JugadorLogin from "./pages/JugadorLogin.jsx";
import VerFichaJugador from "./pages/VerFichaJugador.jsx"; // <-- import agregado

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/manager-login" element={<ManagerLogin />} />
      <Route path="/manager" element={<ManagerDashboard />} />
      <Route path="/registro-jugador" element={<RegistroJugador />} />
      <Route path="/asignar-cuota/:id" element={<AsignarCuota />} />
      <Route path="/ver-cuotas/:jugadorId" element={<VerCuotas />} />
      <Route path="/jugador/:jugadorId" element={<JugadorDashboard />} />
      <Route path="/jugador-login" element={<JugadorLogin />} />
      <Route path="/ver-ficha/:id" element={<VerFichaJugador />} /> {/* <-- nueva ruta */}
    </Routes>
  </BrowserRouter>
);
