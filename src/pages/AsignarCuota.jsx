import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc, updateDoc, doc, getDocs } from "firebase/firestore";

export default function AsignarCuota({ jugador, cerrar, actualizarCuotas }) {
  const [monto, setMonto] = useState("");
  const [mes, setMes] = useState("");
  const [estado, setEstado] = useState("debe");

  useEffect(() => {
    if (jugador.cuotaEditar) {
      setMonto(jugador.cuotaEditar.monto);
      setMes(jugador.cuotaEditar.mes);
      setEstado(jugador.cuotaEditar.estado);
    } else {
      setMonto("");
      setMes("");
      setEstado("debe");
    }
  }, [jugador]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!monto || !mes) {
      alert("Completa todos los campos.");
      return;
    }

    try {
      if (jugador.cuotaEditar) {
        // Modo edición
        const docRef = doc(db, "cuotas", jugador.cuotaEditar.id);
        await updateDoc(docRef, { monto, mes, estado });
        alert("Cuota actualizada");
      } else {
        // Modo creación
        await addDoc(collection(db, "cuotas"), {
          jugadorId: jugador.id,
          monto,
          mes,
          estado,
          fechaCreacion: new Date(),
        });
        alert("Cuota creada");
      }

      // Refrescar lista de cuotas
      const snapshot = await getDocs(collection(db, "cuotas"));
      const lista = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      actualizarCuotas(lista);

      cerrar();
    } catch (error) {
      console.error(error);
      alert("Error al guardar cuota");
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white p-6 rounded shadow-md w-96">
        <h2 className="text-xl font-bold mb-4">
          {jugador.cuotaEditar ? "Editar Cuota" : "Asignar Cuota"} - {jugador.nombre}
        </h2>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            className="w-full p-2 border rounded"
            type="number"
            placeholder="Monto"
            value={monto}
            onChange={(e) => setMonto(e.target.value)}
          />

          <select
            className="w-full p-2 border rounded"
            value={mes}
            onChange={(e) => setMes(e.target.value)}
          >
            <option value="">Selecciona mes</option>
            <option value="1">Enero</option>
            <option value="2">Febrero</option>
            <option value="3">Marzo</option>
            <option value="4">Abril</option>
            <option value="5">Mayo</option>
            <option value="6">Junio</option>
            <option value="7">Julio</option>
            <option value="8">Agosto</option>
            <option value="9">Septiembre</option>
            <option value="10">Octubre</option>
            <option value="11">Noviembre</option>
            <option value="12">Diciembre</option>
          </select>

          <select
            className="w-full p-2 border rounded"
            value={estado}
            onChange={(e) => setEstado(e.target.value)}
          >
            <option value="debe">Debe</option>
            <option value="pagado">Pagado</option>
          </select>

          <div className="flex justify-end gap-2 mt-4">
            <button
              type="button"
              className="px-4 py-2 bg-gray-400 text-white rounded"
              onClick={cerrar}
            >
              Cancelar
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-blue-600 text-white rounded"
            >
              {jugador.cuotaEditar ? "Guardar" : "Crear"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
