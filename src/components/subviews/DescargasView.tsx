const descargas = [
  { name: "Declaración mensual mayo 2026", type: "PDF", date: "2026-06-01", size: "1.2 MB" },
  { name: "CFDI nómina - mayo 2026", type: "XML", date: "2026-05-31", size: "45 KB" },
  { name: "Reporte de retenciones Q1", type: "XLSX", date: "2026-04-15", size: "890 KB" },
  { name: "Constancia de situación fiscal", type: "PDF", date: "2026-03-20", size: "340 KB" },
  { name: "Balance general 2025", type: "PDF", date: "2026-02-28", size: "2.1 MB" },
  { name: "Facturación electrónica anual", type: "ZIP", date: "2026-01-15", size: "15 MB" },
];

const typeIcons: Record<string, string> = { PDF: "📄", XML: "📃", XLSX: "📊", ZIP: "📦" };

export default function DescargasView() {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>⬇️</span> Descargas
      </h3>
      <div className="space-y-2">
        {descargas.map((d, i) => (
          <div key={i} className="flex items-center gap-3 bg-white border border-[#e8e6f0] rounded-xl px-4 py-3 hover:border-[#d0cee0] transition-colors">
            <span className="text-lg">{typeIcons[d.type] || "📄"}</span>
            <div className="flex-1 min-w-0">
              <p className="text-sm text-gray-800 font-medium">{d.name}</p>
              <p className="text-xs text-[#6b6880]">{d.date} · {d.size}</p>
            </div>
            <span className="text-[10px] text-[#6b6880] bg-[#f5f5f8] px-2 py-0.5 rounded">{d.type}</span>
            <button className="px-3 py-1.5 rounded-lg text-xs font-medium text-[#8a85c0] hover:bg-[#b8b5e0]/10 transition-colors">Descargar</button>
          </div>
        ))}
      </div>
    </div>
  );
}
