const activos = [
  { name: "Equipo de cómputo", value: "$25,000", date: "2024-03-15", depreciation: "3 años" },
  { name: "Mobiliario oficina", value: "$18,000", date: "2024-06-01", depreciation: "5 años" },
  { name: "Vehículo", value: "$185,000", date: "2023-01-10", depreciation: "4 años" },
  { name: "Software contable", value: "$12,000", date: "2025-01-01", depreciation: "1 año" },
  { name: "Equipo de comunicación", value: "$8,500", date: "2024-09-20", depreciation: "3 años" },
];

export default function ActivosFijosView() {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <span>🏢</span> Activos Fijos
        </h3>
        <button className="px-4 py-1.5 rounded-lg bg-[#b8b5e0] text-white text-xs font-medium hover:bg-[#a5a2d0] transition-colors">+ Añadir activo</button>
      </div>
      <div className="bg-white border border-[#e8e6f0] rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead>
            <tr className="bg-[#fafafe] border-b border-[#e8e6f0]">
              <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Activo</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Valor</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Fecha adq.</th>
              <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Depreciación</th>
            </tr>
          </thead>
          <tbody>
            {activos.map((a, i) => (
              <tr key={i} className="border-b border-[#e8e6f0]/50">
                <td className="px-4 py-3 text-gray-800 font-medium">{a.name}</td>
                <td className="px-4 py-3 text-gray-800">{a.value}</td>
                <td className="px-4 py-3 text-[#6b6880]">{a.date}</td>
                <td className="px-4 py-3 text-[#6b6880]">{a.depreciation}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
