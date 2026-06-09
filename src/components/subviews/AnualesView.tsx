const anuales = [
  { year: 2026, status: "En curso", progress: "45%" },
  { year: 2025, status: "Completado", progress: "100%" },
  { year: 2024, status: "Completado", progress: "100%" },
  { year: 2023, status: "Completado", progress: "100%" },
];

export default function AnualesView() {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>📅</span> Declaraciones Anuales
      </h3>
      <div className="space-y-2">
        {anuales.map((a, i) => (
          <div key={i} className="bg-white border border-[#e8e6f0] rounded-xl px-5 py-4">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-lg">{a.status === "Completado" ? "✅" : "⏳"}</span>
                <div>
                  <p className="text-sm font-medium text-gray-800">Ejercicio {a.year}</p>
                  <span className={`text-[10px] font-medium ${a.status === "Completado" ? "text-[#5a9e78]" : "text-[#8a85c0]"}`}>
                    {a.status}
                  </span>
                </div>
              </div>
              <span className="text-xs text-[#6b6880]">{a.progress}</span>
            </div>
            <div className="w-full h-1.5 bg-[#f0f0f5] rounded-full">
              <div className={`h-1.5 rounded-full transition-all ${
                a.status === "Completado" ? "bg-[#b5e0c8]" : "bg-[#b8b5e0]"
              }`} style={{ width: a.progress }} />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
