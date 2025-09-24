import jsPDF from "jspdf";
import "jspdf-autotable";

export default function ReportePDF({ ingresos, egresos }) {
  const generarPDF = () => {
    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Reporte Chile Bolita", 14, 22);

    doc.autoTable({
      head: [["#", "Monto", "Fecha"]],
      body: ingresos.map((i, idx) => [idx + 1, `$${i.monto}`, i.fecha]),
      startY: 30,
      theme: "grid"
    });

    doc.autoTable({
      head: [["#", "Monto", "Fecha"]],
      body: egresos.map((e, idx) => [idx + 1, `$${e.monto}`, e.fecha]),
      startY: doc.lastAutoTable.finalY + 10,
      theme: "grid"
    });

    const totalIngresos = ingresos.reduce((acc, i) => acc + Number(i.monto), 0);
    const totalEgresos = egresos.reduce((acc, e) => acc + Number(e.monto), 0);

    doc.text(
      `Total Ingresos: $${totalIngresos} | Total Egresos: $${totalEgresos} | Utilidad: $${totalIngresos - totalEgresos}`,
      14,
      doc.lastAutoTable.finalY + 20
    );

    doc.save("reporte-chile-bolita.pdf");
  };

  return (
    <button
      onClick={generarPDF}
      className="bg-red-600 hover:bg-red-700 w-full p-3 rounded-lg font-semibold mt-4"
    >
      Descargar PDF
    </button>
  );
}