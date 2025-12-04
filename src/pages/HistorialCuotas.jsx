import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { collection, getDocs, updateDoc, deleteDoc, doc } from "firebase/firestore";
import AsignarCuota from "./AsignarCuota";

export default function HistorialCuotas() {
  const { jugadorId } = useParams();
  const navigate = useNavigate();
  const [cuotas, setCuotas] = useState([]);
  const [jugador, setJugador] = useState(null);
  const [cuotaEditar, setCuotaEditar] = useState(null);

  useEffect(() => {
    const obtenerCuotas = async () => {
      const snapshot = await getDocs(collection(db, "cuotas"));
      const lista = snapshot.docs
        .map(doc => ({ id: doc.id, ...doc.data() }))
        .filter(c => c.jugadorId === jugadorId)
        .sort((a,b) => Number(a.mes) - Number(b.mes));
      setCuotas(lista);
    };

    const obtenerJugador = async () => {
      const snapshot = await getDocs(collection(db, "jugadores"));
      const j = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }))
        .find(j => j.id === jugadorId);
      setJugador(j);
    }

    obtenerJugador();
    obtenerCuotas();
  }, [jugadorId]);

  const toggleEstado = async (cuota) => {
    const nuevoEstado = cuota.estado === "pagado" ? "debe" : "pagado";
    await updateDoc(doc(db, "cuotas", cuota.id), { estado: nuevoEstado });
    setCuotas(prev => prev.map(c => c.id === cuota.id ? { ...c, estado: nuevoEstado } : c));
  };

  const eliminarCuota = async (cuota) => {
    const confirm = window.confirm(`¿Seguro que querés eliminar la cuota de ${cuota.mes}?`);
    if (!confirm) return;
    await deleteDoc(doc(db, "cuotas", cuota.id));
    setCuotas(prev => prev.filter(c => c.id !== cuota.id));
  };

  if (!jugador) return <p>Cargando jugador...</p>;

  return (
    <div className="p-5">
      <button onClick={() => navigate(-1)} className="mb-4 px-4 py-2 bg-gray-500 text-white rounded">Volver</button>
      <h1 className="text-2xl font-bold mb-4">Historial de cuotas - {jugador.nombre}</h1>

      {cuotas.length === 0 ? (
        <p>No hay cuotas registradas.</p>
      ) : (
        <div className="space-y-2">
          {cuotas.map(c => (
            <div key={c.id} className="border p-2 rounded flex justify-between items-center bg-gray-50">
              <div>
                <p>Mes: {c.mes}</p>
                <p>Monto: ${c.monto}</p>
                <p>
                  Estado: <span className={c.estado === "pagado" ? "text-green-600 font-semibold" : "text-red-600 font-semibold"}>{c.estado}</span>
                </p>
              </div>
              <div className="flex gap-2">
                <button onClick={() => toggleEstado(c)} className="px-2 py-1 bg-green-500 text-white rounded text-sm">
                  Marcar {c.estado === "pagado" ? "Debe" : "Pagado"}
                </button>
                <button onClick={() => setCuotaEditar(c)} className="px-2 py-1 bg-yellow-500 text-white rounded text-sm">
                  Editar
                </button>
                <button onClick={() => eliminarCuota(c)} className="px-2 py-1 bg-red-500 text-white rounded text-sm">
                  Eliminar
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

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
