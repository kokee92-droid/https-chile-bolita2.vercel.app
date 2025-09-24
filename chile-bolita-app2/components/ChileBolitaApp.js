import { useState } from "react";
import Login from "./Login";
import ReportePDF from "./ReportePDF";

export default function ChileBolitaApp() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [ingresos, setIngresos] = useState([]);
  const [egresos, setEgresos] = useState([]);

  const agregarIngreso = (monto) => {
    setIngresos([...ingresos, { monto, fecha: new Date().toLocaleString() }]);
  };

  const agregarEgreso = (monto) => {
    setEgresos([...egresos, { monto, fecha: new Date().toLocaleString() }]);
  };

  if (!loggedIn) return <Login onLogin={() => setLoggedIn(true)} />;

  const totalIngresos = ingresos.reduce((acc, i) => acc + Number(i.monto), 0);
  const totalEgresos = egresos.reduce((acc, e) => acc + Number(e.monto), 0);

  return (
    <div className="w-full max-w-2xl p-6">
      <h1 className="text-3xl font-bold text-red-500 text-center mb-6">
        Chile Bolita - Panel
      </h1>

      <div className="grid grid-cols-2 gap-4 mb-6">
        <button
          className="bg-red-600 hover:bg-red-700 rounded-lg p-3 font-semibold"
          onClick={() => {
            const monto = prompt("Ingresa el monto de INGRESO:");
            if (monto) agregarIngreso(monto);
          }}
        >
          ➕ Agregar Ingreso
        </button>
        <button
          className="bg-gray-800 hover:bg-gray-900 rounded-lg p-3 font-semibold"
          onClick={() => {
            const monto = prompt("Ingresa el monto de EGRESO:");
            if (monto) agregarEgreso(monto);
          }}
        >
          ➖ Agregar Egreso
        </button>
      </div>

      <div className="bg-gray-900 p-4 rounded-lg shadow mb-6">
        <p>📈 Ingresos: ${totalIngresos}</p>
        <p>📉 Egresos: ${totalEgresos}</p>
        <p className="font-bold text-red-400">
          💰 Utilidad: ${totalIngresos - totalEgresos}
        </p>
      </div>

      <ReportePDF ingresos={ingresos} egresos={egresos} />
    </div>
  );
}