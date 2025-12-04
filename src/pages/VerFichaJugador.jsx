
import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc } from "firebase/firestore"; // <-- IMPORTAR getDoc y doc

export default function VerFichaJugador() {
  const { id } = useParams();
  const [jugador, setJugador] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const fetchJugador = async () => {
      try {
        const docRef = doc(db, "jugadores", id); // <-- referencia al doc por id
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setJugador({ id: docSnap.id, ...docSnap.data() });
        } else {
          console.log("No se encontró el jugador");
        }
      } catch (err) {
        console.error("Error al traer jugador:", err);
      }
    };

    fetchJugador();
  }, [id]);

  if (!jugador) return <p className="p-4 text-center">Cargando...</p>;

  return (
    <div className="p-4 max-w-4xl mx-auto">
      <button
        onClick={() => navigate("/manager")}
        className="mb-4 px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
      >
        Volver al Dashboard
      </button>

      <div className="bg-white shadow-md rounded p-6 space-y-4">
        <h2 className="text-2xl font-bold text-center mb-4">
          {jugador.nombre} {jugador.apellido}
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <p className="font-semibold">Edad:</p>
            <p>{jugador.edad}</p>
          </div>
          <div>
            <p className="font-semibold">Fecha de nacimiento:</p>
            <p>{jugador.nacimiento}</p>
          </div>
          <div>
            <p className="font-semibold">Categoría:</p>
            <p>{jugador.categoria}</p>
          </div>
          <div>
            <p className="font-semibold">Celular:</p>
            <p>{jugador.celular}</p>
          </div>
          <div>
            <p className="font-semibold">Email:</p>
            <p>{jugador.email}</p>
          </div>
          <div>
            <p className="font-semibold">Posición:</p>
            <p>{jugador.posicion || "No informado"}</p>
          </div>
        </div>

        <div className="mt-6 flex justify-center gap-4">
          <button
            onClick={() => navigate(`/ver-cuotas/${jugador.id}`)}
            className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          >
            Ver cuotas
          </button>
          <button
            onClick={() => navigate("/manager")}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Volver al Dashboard
          </button>
        </div>
      </div>
    </div>
  );
}
