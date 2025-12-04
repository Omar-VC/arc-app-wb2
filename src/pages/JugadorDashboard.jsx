import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { db } from "../firebase";
import { doc, getDoc, collection, getDocs, query, where } from "firebase/firestore";

export default function JugadorDashboard() {
  const { jugadorId } = useParams();
  const [jugador, setJugador] = useState(null);
  const [cuotas, setCuotas] = useState([]);

  useEffect(() => {
    const fetchJugador = async () => {
      const docRef = doc(db, "jugadores", jugadorId);
      const docSnap = await getDoc(docRef);
      if (docSnap.exists()) setJugador(docSnap.data());
    };

    const fetchCuotas = async () => {
      const q = query(collection(db, "cuotas"), where("jugadorId", "==", jugadorId));
      const snapshot = await getDocs(q);
      const lista = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
      setCuotas(lista);
    };

    fetchJugador();
    fetchCuotas();
  }, [jugadorId]);

  if (!jugador) return <p className="p-6">Cargando datos...</p>;

  const deudaTotal = cuotas
    .filter((c) => c.estado === "debe")
    .reduce((acc, c) => acc + Number(c.monto), 0);

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Bienvenido, {jugador.nombre}</h1>

      <div className="border p-4 rounded mb-6 bg-white shadow-sm">
        <h2 className="font-semibold text-lg mb-2">Información personal</h2>
        <p><strong>Nombre:</strong> {jugador.nombre} {jugador.apellido}</p>
        <p><strong>Edad:</strong> {jugador.edad}</p>
        <p><strong>Fecha de nacimiento:</strong> {jugador.nacimiento}</p>
        <p><strong>Categoría:</strong> {jugador.categoria}</p>
        <p><strong>Posición:</strong> {jugador.posicion}</p>
        <p><strong>Celular:</strong> {jugador.celular}</p>
        <p><strong>Email:</strong> {jugador.email}</p>
      </div>

      <div className="border p-4 rounded bg-white shadow-sm">
        <h2 className="font-semibold text-lg mb-2">Cuotas</h2>
        {cuotas.length === 0 ? (
          <p>No tiene cuotas asignadas.</p>
        ) : (
          <>
            <ul className="mb-2">
              {cuotas.map((c) => (
                <li key={c.id}>
                  Mes {c.mes}: ${c.monto} - <span className={c.estado === "pagado" ? "text-green-600" : "text-red-600"}>{c.estado}</span>
                </li>
              ))}
            </ul>
            <p className="font-semibold">Deuda total: ${deudaTotal}</p>
          </>
        )}
      </div>
    </div>
  );
}
