import { useNavigate } from "react-router-dom";

export default function Login() {
  const navigate = useNavigate();

  return (
    <div className="p-4 max-w-md mx-auto">
      <h1 className="text-2xl font-bold text-center">Acceso</h1>

      {/* Sección manager */}
      <div className="mt-6 text-center">
        <h2 className="text-xl font-semibold">¿Sos manager?</h2>
        <button
          onClick={() => navigate("/manager-login")}
          className="mt-2 px-4 py-2 bg-blue-600 text-white rounded"
        >
          Ingresar
        </button>
      </div>

      {/* Sección jugador - registro */}
      <div className="mt-6 text-center">
        <p>¿Querés registrarte como jugador?</p>
        <a href="/registro-jugador" className="text-blue-500 underline">
          Completar formulario
        </a>
      </div>

      {/* Sección jugador - login */}
      <div className="mt-6 text-center">
        <p>¿Ya tenés cuenta como jugador?</p>
        <a href="/jugador-login" className="text-blue-500 underline">
          Ingresar como jugador
        </a>
      </div>
    </div>
  );
}
