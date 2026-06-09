export default function SubirRetencionesView() {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>📤</span> Subir Retenciones
      </h3>
      <div className="bg-white border border-[#e8e6f0] rounded-xl p-5">
        <div className="flex flex-col items-center justify-center border-2 border-dashed border-[#d0cee0] rounded-xl py-10 px-6">
          <span className="text-4xl mb-3">📂</span>
          <p className="text-sm font-medium text-gray-700">Arrastra tu archivo de retenciones aquí</p>
          <p className="text-xs text-[#6b6880] mt-1 mb-4">Formatos aceptados: .txt, .csv, .xlsx (máx 10 MB)</p>
          <label className="px-5 py-2 rounded-lg bg-[#b8b5e0] text-white text-xs font-medium cursor-pointer hover:bg-[#a5a2d0] transition-colors">
            Seleccionar archivo
            <input type="file" accept=".txt,.csv,.xlsx" className="hidden" />
          </label>
        </div>
        <div className="mt-4 space-y-2">
          <p className="text-xs font-medium text-gray-700">Retenciones recientes</p>
          {[{ name: "retenciones_2026_05.csv", date: "2026-05-28", size: "12 KB" },
            { name: "retenciones_2026_04.xlsx", date: "2026-04-25", size: "24 KB" },
          ].map((f, i) => (
            <div key={i} className="flex items-center gap-3 text-xs text-[#6b6880] bg-[#f5f5f8] px-3 py-2 rounded-lg">
              <span>📄</span>
              <span className="flex-1">{f.name}</span>
              <span>{f.date}</span>
              <span>{f.size}</span>
              <button className="text-[#8a85c0] hover:underline">Descargar</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
