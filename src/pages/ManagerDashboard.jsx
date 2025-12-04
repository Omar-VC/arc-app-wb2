
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";
import AsignarCuota from "./AsignarCuota";
import { useNavigate } from "react-router-dom";

export default function ManagerDashboard() {
  const [jugadores, setJugadores] = useState([]);
  const [jugadorSeleccionado, setJugadorSeleccionado] = useState(null);
  const navigate = useNavigate();

  // Obtener jugadores
  useEffect(() => {
    const obtenerJugadores = async () => {
      const snapshot = await getDocs(collection(db, "jugadores"));
      const lista = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setJugadores(lista);
    };
    obtenerJugadores();
  }, []);

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <h1 className="text-2xl md:text-3xl font-bold mb-6 text-center">Panel de Manager</h1>

      {jugadores.length === 0 && (
        <p className="text-gray-500 text-center">No hay jugadores registrados.</p>
      )}

      {jugadores.map((j) => (
        <div
          key={j.id}
          className="border rounded p-4 mb-4 bg-white shadow-sm flex flex-col md:flex-row justify-between items-center gap-4 md:gap-6"
        >
          {/* Nombre del jugador */}
          <div className="flex-1 text-left md:text-left">
            <p className="font-bold text-lg">{j.nombre} {j.apellido}</p>
          </div>

          {/* Botones de acción */}
          <div className="flex flex-row md:flex-row gap-2 md:gap-4 flex-wrap justify-center md:justify-end">
            <button
              onClick={() => navigate(`/ver-cuotas/${j.id}`)}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition"
            >
              Ver cuotas
            </button>
            <button
              onClick={() => navigate(`/ver-ficha/${j.id}`)}
              className="px-4 py-2 bg-gray-600 text-white rounded hover:bg-gray-700 transition"
            >
              Ver ficha
            </button>
            <button
              onClick={() => setJugadorSeleccionado(j)}
              className="px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700 transition"
            >
              Asignar cuota
            </button>
          </div>
        </div>
      ))}

      {/* Modal / Formulario Asignar Cuota */}
      {jugadorSeleccionado && (
        <AsignarCuota
          jugador={jugadorSeleccionado}
          cerrar={() => setJugadorSeleccionado(null)}
          actualizarCuotas={() => {}}
        />
      )}
    </div>
  );
}
