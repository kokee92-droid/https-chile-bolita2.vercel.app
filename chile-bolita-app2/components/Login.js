import { useState } from "react";

export default function Login({ onLogin }) {
  const [pin, setPin] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (pin === "0000") {
      onLogin();
    } else {
      alert("PIN incorrecto");
    }
  };

  return (
    <div className="bg-gray-900 p-6 rounded-lg shadow-lg w-80 text-center">
      <h2 className="text-xl font-bold mb-4 text-red-500">Chile Bolita</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="password"
          value={pin}
          onChange={(e) => setPin(e.target.value)}
          placeholder="Ingresa tu PIN"
          className="w-full p-2 mb-4 rounded bg-gray-800 text-white text-center"
        />
        <button
          type="submit"
          className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold"
        >
          Entrar
        </button>
      </form>
    </div>
  );
}