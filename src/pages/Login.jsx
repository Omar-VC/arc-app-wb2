import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold">Acceso</h1>

      <div className="mt-6">
        <h2 className="text-xl font-semibold">¿Sos manager?</h2>
        <button
          onClick={() => navigate("/manager-login")}
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Ingresar
        </button>
      </div>

      <div className="mt-6">
        <p>¿Querés registrarte como jugador?</p>
        <a href="/registro-jugador" className="text-blue-500 underline">
          Completar formulario
        </a>
      </div>
    </div>
  );
}
