import { useState } from "react";

export default function CalculoView() {
  const [ingreso, setIngreso] = useState("");

  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>🧮</span> Cálculo de ISR
      </h3>
      <div className="bg-white border border-[#e8e6f0] rounded-xl p-5">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-3">
            <div>
              <label className="text-xs text-[#6b6880] block mb-1">Ingreso mensual ($)</label>
              <input
                type="number"
                value={ingreso}
                onChange={(e) => setIngreso(e.target.value)}
                placeholder="0.00"
                className="w-full px-4 py-2.5 rounded-xl border border-[#e8e6f0] text-sm text-gray-800 placeholder:text-[#a8a5b8]"
              />
            </div>
            <div>
              <label className="text-xs text-[#6b6880] block mb-1">Deducción opcional ($)</label>
              <input type="text" placeholder="0.00" className="w-full px-4 py-2.5 rounded-xl border border-[#e8e6f0] text-sm text-gray-800 placeholder:text-[#a8a5b8]" />
            </div>
            <button className="px-5 py-2.5 rounded-xl bg-[#b8b5e0] text-white text-xs font-medium hover:bg-[#a5a2d0] transition-colors">Calcular</button>
          </div>
          <div className="bg-[#fafafe] rounded-xl p-4 flex flex-col justify-center items-center">
            <p className="text-xs text-[#6b6880] mb-2">ISR estimado</p>
            <p className="text-3xl font-bold text-gray-800">$ --</p>
            <p className="text-[10px] text-[#6b6880] mt-1">Con base en la tabla de 2026</p>
          </div>
        </div>
      </div>
    </div>
  );
}
