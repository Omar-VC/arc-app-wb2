import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";

export default function ManagerLogin() {
  const [email, setEmail] = useState("");
  const [pass, setPass] = useState("");
  const navigate = useNavigate();
  const auth = getAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, pass);
      navigate("/manager");
    } catch (err) {
      alert("Error de login: " + err.message);
    }
  };

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-2xl font-bold mb-4">Ingreso Managers</h1>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input className="w-full p-2 border rounded" type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} />
        <input className="w-full p-2 border rounded" type="password" placeholder="Contraseña" value={pass} onChange={e=>setPass(e.target.value)} />
        <button className="w-full bg-blue-600 text-white py-2 rounded" type="submit">Ingresar</button>
      </form>
    </div>
  );
}
