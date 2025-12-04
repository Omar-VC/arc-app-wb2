import { useState } from "react";
import { db } from "../firebase";
import { collection, query, where, getDocs } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function JugadorLogin() {
  const navigate = useNavigate();
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!form.email || !form.password) {
      setError("Completa ambos campos.");
      return;
    }

    try {
      const q = query(
        collection(db, "jugadores"),
        where("email", "==", form.email),
        where("password", "==", form.password)
      );

      const snapshot = await getDocs(q);
      if (snapshot.empty) {
        setError("Email o contraseña incorrectos.");
        return;
      }

      const jugador = snapshot.docs[0].data();
      const jugadorId = snapshot.docs[0].id;

      // Guardar id en localStorage o context si quieres mantener sesión
      localStorage.setItem("jugadorId", jugadorId);

      // Redirigir a la página del jugador
      navigate(`/jugador/${jugadorId}`);
    } catch (err) {
      console.error(err);
      setError("Error al iniciar sesión.");
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Login Jugador</h1>
      {error && <p className="text-red-600 mb-2">{error}</p>}

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          type="email"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          className="w-full p-2 border rounded"
          type="password"
          name="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={handleChange}
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded"
        >
          Ingresar
        </button>
      </form>
    </div>
  );
}
