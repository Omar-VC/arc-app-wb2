import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs, updateDoc, deleteDoc, doc, getDoc } from "firebase/firestore";

import AsignarCuota from "./AsignarCuota";

export default function VerCuotas() {
  const { jugadorId } = useParams();
  const [jugador, setJugador] = useState(null);
  const [cuotas, setCuotas] = useState([]);
  const [cuotaEditar, setCuotaEditar] = useState(null);
  const navigate = useNavigate();

  // Traer info del jugador
  useEffect(() => {
    const fetchJugador = async () => {
      const docRef = doc(db, "jugadores", jugadorId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setJugador({ id: docSnap.id, ...docSnap.data() });
    };
    fetchJugador();
  }, [jugadorId]);

  // Traer cuotas
  useEffect(() => {
    const fetchCuotas = async () => {
      const snapshot = await getDocs(collection(db, "cuotas"));
      const lista = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
      setCuotas(lista.filter(c => c.jugadorId === jugadorId));
    };
    fetchCuotas();
  }, [jugadorId]);

  const toggleEstado = async (cuota) => {
    const nuevoEstado = cuota.estado === "pagado" ? "debe" : "pagado";
    const docRef = doc(db, "cuotas", cuota.id);
    await updateDoc(docRef, { estado: nuevoEstado });
    setCuotas(prev => prev.map(c => c.id === cuota.id ? { ...c, estado: nuevoEstado } : c));
  };

  const eliminarCuota = async (cuota) => {
    const confirm = window.confirm(`¿Seguro que querés eliminar la cuota de ${cuota.mes}?`);
    if (!confirm) return;
    await deleteDoc(doc(db, "cuotas", cuota.id));
    setCuotas(prev => prev.filter(c => c.id !== cuota.id));
  };

  const deudaTotal = cuotas
    .filter(c => c.estado === "debe")
    .reduce((acc, c) => acc + Number(c.monto), 0);

  if (!jugador) return <p className="p-4 text-center">Cargando...</p>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <button
        onClick={() => navigate("/manager")}
        className="mb-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        Volver al Dashboard
      </button>

      <h2 className="text-2xl font-bold mb-2">{jugador.nombre} {jugador.apellido}</h2>
      <p className="mb-4 font-semibold text-red-600">
        Deuda total: ${deudaTotal} ({cuotas.filter(c => c.estado === "debe").length} cuotas pendientes)
      </p>

      <div className="space-y-2">
        {cuotas.length === 0 && <p className="text-gray-500">No tiene cuotas asignadas.</p>}

        {cuotas.map(c => (
          <div
            key={c.id}
            className="border rounded p-3 flex flex-col md:flex-row justify-between items-center bg-gray-50"
          >
            <div className="flex-1 text-left">
              <p>Mes: {c.mes}</p>
              <p>Monto: ${c.monto}</p>
              <p>
                Estado:{" "}
                <span className={c.estado === "pagado" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>
                  {c.estado}
                </span>
              </p>
            </div>

            <div className="flex gap-2 mt-2 md:mt-0">
              <button
                onClick={() => toggleEstado(c)}
                className="px-3 py-1 bg-green-500 text-white rounded hover:bg-green-600"
              >
                Marcar {c.estado === "pagado" ? "Debe" : "Pagado"}
              </button>
              <button
                onClick={() => setCuotaEditar(c)}
                className="px-3 py-1 bg-yellow-500 text-white rounded hover:bg-yellow-600"
              >
                Editar
              </button>
              <button
                onClick={() => eliminarCuota(c)}
                className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600"
              >
                Eliminar
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Modal de edición / creación de cuota */}
      {cuotaEditar && (
        <AsignarCuota
          jugador={{ ...jugador, cuotaEditar }}
          cerrar={() => setCuotaEditar(null)}
          actualizarCuotas={setCuotas}
        />
      )}
    </div>
  );
}
