import { useState } from "react";

export default function CalculoAnualView() {
  const [year, setYear] = useState("2026");

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>📊</span> Cálculo Anual
      </h3>
      <div className="bg-white border border-[#e8e6f0] rounded-xl p-5">
        <div className="flex items-center gap-3 mb-4">
          <label className="text-xs text-[#6b6880]">Ejercicio fiscal:</label>
          <select
            value={year}
            onChange={(e) => setYear(e.target.value)}
            className="px-3 py-2 rounded-lg border border-[#e8e6f0] text-sm bg-white text-gray-800"
          >
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>
          <button className="px-4 py-2 rounded-lg bg-[#b8b5e0] text-white text-xs font-medium hover:bg-[#a5a2d0] transition-colors">Calcular</button>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            { label: "Ingresos", value: "$ --" },
            { label: "Deducciones", value: "$ --" },
            { label: "ISR causado", value: "$ --" },
            { label: "Saldo a favor", value: "$ --" },
          ].map((item, i) => (
            <div key={i} className="bg-[#fafafe] rounded-xl p-3 text-center">
              <p className="text-[10px] text-[#6b6880]">{item.label}</p>
              <p className="text-lg font-bold text-gray-800 mt-1">{item.value}</p>
            </div>
          ))}
        </div>
        <p className="text-[10px] text-[#6b6880] mt-3 text-center">Los resultados son estimados. Consulta con tu asesor.</p>
      </div>
    </div>
  );
}
