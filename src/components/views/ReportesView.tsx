"use client";

const reportes = [
  { name: "Declaraciones mensuales", type: "PDF", date: "2026-06-01", size: "2.4 MB" },
  { name: "Resumen fiscal Q1 2026", type: "PDF", date: "2026-04-05", size: "1.8 MB" },
  { name: "Carga masiva CFDI", type: "XLSX", date: "2026-05-28", size: "4.2 MB" },
  { name: "Reporte de retenciones", type: "PDF", date: "2026-05-15", size: "980 KB" },
  { name: "Balance general anual", type: "XLSX", date: "2026-03-20", size: "3.1 MB" },
  { name: "Estado de resultados", type: "PDF", date: "2026-02-28", size: "1.5 MB" },
];

const categorias = ["Todos", "Declaraciones", "CFDI", "Contabilidad", "Nómina"];

const typeIcons: Record<string, string> = {
  PDF: "📄",
  XLSX: "📊",
};

export default function ReportesView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-semibold text-gray-800">Reportes</h2>
          <button className="px-4 py-2 rounded-xl bg-[#b8b5e0] text-white text-xs font-medium hover:bg-[#a5a2d0] transition-colors">
            + Generar reporte
          </button>
        </div>

        {/* Category filters */}
        <div className="flex gap-2">
          {categorias.map((cat) => (
            <button
              key={cat}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                cat === "Todos" ? "bg-[#b8b5e0]/15 text-[#8a85c0]" : "text-[#6b6880] hover:bg-[#f5f5f8]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Report list */}
        <div className="space-y-2">
          {reportes.map((r, i) => (
            <div
              key={i}
              className="flex items-center gap-4 bg-white rounded-xl px-4 py-3 border border-[#e8e6f0] hover:border-[#d0cee0] transition-colors cursor-pointer"
            >
              <span className="text-xl">{typeIcons[r.type]}</span>
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800 font-medium">{r.name}</p>
                <p className="text-xs text-[#6b6880]">{r.date}</p>
              </div>
              <div className="text-right">
                <span className="text-xs text-[#6b6880] bg-[#f5f5f8] px-2 py-1 rounded">{r.type}</span>
                <p className="text-[10px] text-[#6b6880] mt-0.5">{r.size}</p>
              </div>
              <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#8a85c0] hover:bg-[#b8b5e0]/10 transition-colors">
                Descargar
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
