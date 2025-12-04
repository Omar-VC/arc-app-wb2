import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc } from "firebase/firestore";
import { useNavigate } from "react-router-dom";

export default function RegistroJugador() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    nombre: "",
    apellido: "",
    edad: "",
    nacimiento: "",
    categoria: "",
    celular: "",
    email: "",
    posicion: "", // posición seleccionada
    password: "", // nueva contraseña
  });

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validación básica
    if (!form.nombre || !form.apellido || !form.email || !form.posicion || !form.password) {
      alert("Completa todos los campos obligatorios.");
      return;
    }

    try {
      await addDoc(collection(db, "jugadores"), {
        ...form,
        creado: new Date(),
      });

      alert("Jugador registrado con éxito.");
      navigate("/jugador-login"); // redirige al login de jugadores
    } catch (error) {
      console.error(error);
      alert("Error al registrar jugador.");
    }
  };

  return (
    <div className="p-6 max-w-lg mx-auto">
      <h1 className="text-2xl font-bold mb-4">Registro de Jugador</h1>

      <form onSubmit={handleSubmit} className="space-y-4">
        <input
          className="w-full p-2 border rounded"
          name="nombre"
          placeholder="Nombre"
          value={form.nombre}
          onChange={handleChange}
        />

        <input
          className="w-full p-2 border rounded"
          name="apellido"
          placeholder="Apellido"
          value={form.apellido}
          onChange={handleChange}
        />

        <input
          className="w-full p-2 border rounded"
          name="edad"
          type="number"
          placeholder="Edad"
          value={form.edad}
          onChange={handleChange}
        />

        <input
          className="w-full p-2 border rounded"
          name="nacimiento"
          type="date"
          value={form.nacimiento}
          onChange={handleChange}
        />

        <select
          className="w-full p-2 border rounded"
          name="categoria"
          value={form.categoria}
          onChange={handleChange}
        >
          <option value="">Selecciona categoría</option>
          <option value="M15">M15</option>
          <option value="M16">M16</option>
          <option value="M17">M17</option>
          <option value="M18">M18</option>
        </select>

        <input
          className="w-full p-2 border rounded"
          name="celular"
          placeholder="Celular"
          value={form.celular}
          onChange={handleChange}
        />

        <input
          className="w-full p-2 border rounded"
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />

        <select
          className="w-full p-2 border rounded"
          name="posicion"
          value={form.posicion}
          onChange={handleChange}
        >
          <option value="">Selecciona posición</option>
          <option value="Medio Scrum">Medio Scrum</option>
          <option value="Apertura">Apertura</option>
          <option value="Centro">Centro</option>
          <option value="Wing">Wing</option>
          <option value="Fullback">Fullback</option>
          <option value="Hooker">Hooker</option>
          <option value="Pilar">Pilar</option>
          <option value="Segunda">Segunda</option>
          <option value="Tercera">Tercera</option>
        </select>

        <input
          className="w-full p-2 border rounded"
          name="password"
          type="password"
          placeholder="Contraseña"
          value={form.password}
          onChange={handleChange}
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded mt-4"
        >
          Registrarse
        </button>
      </form>
    </div>
  );
}
