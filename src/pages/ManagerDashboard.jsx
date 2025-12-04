
import { useEffect, useState } from "react";
import { db } from "../firebase";
import {
  collection,
  getDocs,
  updateDoc,
  deleteDoc,
  doc,
} from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import AsignarCuota from "./AsignarCuota";

export default function ManagerDashboard() {
  const [jugadores, setJugadores] = useState([]);
  const [cuotas, setCuotas] = useState([]);
  const [jugadorSeleccionado, setJugadorSeleccionado] = useState(null);

  const navigate = useNavigate();

  // Obtener jugadores
  useEffect(() => {
    const obtenerJugadores = async () => {
      const snapshot = await getDocs(collection(db, "jugadores"));
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setJugadores(lista);
    };
    obtenerJugadores();
  }, []);

  // Obtener cuotas
  useEffect(() => {
    const obtenerCuotas = async () => {
      const snapshot = await getDocs(collection(db, "cuotas"));
      const lista = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setCuotas(lista);
    };
    obtenerCuotas();
  }, []);

  const cuotasJugador = (idJugador) => {
    return cuotas
      .filter((c) => c.jugadorId === idJugador)
      .sort((a, b) => String(a.mes).localeCompare(String(b.mes)));
  };

  const toggleEstado = async (cuota) => {
    const nuevoEstado = cuota.estado === "pagado" ? "debe" : "pagado";
    const docRef = doc(db, "cuotas", cuota.id);
    await updateDoc(docRef, { estado: nuevoEstado });

    setCuotas((prev) =>
      prev.map((c) => (c.id === cuota.id ? { ...c, estado: nuevoEstado } : c))
    );
  };

  const eliminarCuota = async (cuota) => {
    const confirm = window.confirm(
      `¿Seguro que querés eliminar la cuota de ${cuota.mes}?`
    );
    if (!confirm) return;

    await deleteDoc(doc(db, "cuotas", cuota.id));
    setCuotas((prev) => prev.filter((c) => c.id !== cuota.id));
  };

  return (
    <div className="p-5">
      <h1 className="text-3xl font-bold mb-6">Panel de Manager</h1>

      {jugadores.length === 0 && (
        <p className="text-gray-500">No hay jugadores registrados.</p>
      )}

      {jugadores.map((j) => (
        <div
          key={j.id}
          className="border rounded p-4 mb-4 bg-white shadow-sm"
        >
          <p className="font-bold text-lg">
            {j.nombre} {j.apellido}
          </p>
          <p className="text-gray-700">Categoría: {j.categoria}</p>
          <p className="text-gray-700">Edad: {j.edad}</p>
          <p className="text-gray-700">Celular: {j.celular}</p>

          <div className="mt-3 flex gap-2">
            <button
              onClick={() => setJugadorSeleccionado(j)}
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              Asignar cuota
            </button>

            <button
              onClick={() => navigate(`/historial/${j.id}`)}
              className="px-4 py-2 bg-gray-600 text-white rounded"
            >
              Ver historial
            </button>
          </div>

          {/* CUOTAS DEL JUGADOR (solo mes actual) */}
          <div className="mt-4">
            <h3 className="font-semibold mb-2">Cuota actual</h3>
            {cuotasJugador(j.id)
              .filter(
                (c) =>
                  new Date().getMonth() + 1 === Number(c.mes) // Mes actual
              )
              .map((c) => (
                <div
                  key={c.id}
                  className="border p-2 rounded mb-2 bg-gray-50 flex justify-between items-center"
                >
                  <div>
                    <p>Monto: ${c.monto}</p>
                    <p>
                      Estado:{" "}
                      <span
                        className={
                          c.estado === "pagado"
                            ? "text-green-600 font-semibold"
                            : "text-red-600 font-semibold"
                        }
                      >
                        {c.estado}
                      </span>
                    </p>
                    <p>Mes: {c.mes}</p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => toggleEstado(c)}
                      className="px-2 py-1 bg-green-500 text-white rounded text-sm"
                    >
                      Marcar {c.estado === "pagado" ? "Debe" : "Pagado"}
                    </button>
                    <button
                      onClick={() => setJugadorSeleccionado({ ...j, cuotaEditar: c })}
                      className="px-2 py-1 bg-yellow-500 text-white rounded text-sm"
                    >
                      Editar
                    </button>
                    <button
                      onClick={() => eliminarCuota(c)}
                      className="px-2 py-1 bg-red-500 text-white rounded text-sm"
                    >
                      Eliminar
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}

      {/* MODAL / FORMULARIO */}
      {jugadorSeleccionado && (
        <AsignarCuota
          jugador={jugadorSeleccionado}
          cerrar={() => setJugadorSeleccionado(null)}
          actualizarCuotas={(nuevas) => setCuotas(nuevas)}
        />
      )}
    </div>
  );
}
