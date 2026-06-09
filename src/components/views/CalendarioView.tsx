"use client";

import { useState } from "react";

const diasSemana = ["Dom", "Lun", "Mar", "Mié", "Jue", "Vie", "Sáb"];

const eventos: Record<number, { label: string; type: string }[]> = {
  5: [{ label: "Cita - García", type: "cita" }],
  8: [{ label: "Declaración Pérez", type: "declaracion" }],
  10: [{ label: "Recordatorio masivo", type: "recordatorio" }],
  12: [{ label: "Revisión equipo", type: "reunion" }],
  15: [{ label: "Cierre mensual", type: "declaracion" }],
  18: [{ label: "Llamada - López", type: "cita" }],
  22: [{ label: "Entrega reportes", type: "reunion" }],
  25: [{ label: "Pago proveedores", type: "declaracion" }],
  28: [{ label: "Corte mensual", type: "reunion" }],
};

const typeColors: Record<string, string> = {
  cita: "bg-[#b8b5e0]/20 text-[#8a85c0] border-l-[#b8b5e0]",
  declaracion: "bg-[#b5e0c8]/30 text-[#5a9e78] border-l-[#b5e0c8]",
  recordatorio: "bg-[#e0b5b5]/20 text-[#c08080] border-l-[#e0b5b5]",
  reunion: "bg-[#d0cee0]/30 text-[#6b6880] border-l-[#d0cee0]",
};

export default function CalendarioView() {
  const [month] = useState("Junio 2026");

  const dias = Array.from({ length: 30 }, (_, i) => i + 1);

  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Calendario</h2>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1.5 rounded-lg bg-[#f5f5f8] text-xs text-[#6b6880] hover:bg-[#e8e6f0] transition-colors">◀</button>
            <span className="text-sm font-medium text-gray-700 w-28 text-center">{month}</span>
            <button className="px-3 py-1.5 rounded-lg bg-[#f5f5f8] text-xs text-[#6b6880] hover:bg-[#e8e6f0] transition-colors">▶</button>
          </div>
        </div>

        {/* Calendar Grid */}
        <div className="bg-white rounded-xl border border-[#e8e6f0] overflow-hidden">
          <div className="grid grid-cols-7 border-b border-[#e8e6f0]">
            {diasSemana.map((d) => (
              <div key={d} className="px-2 py-2 text-xs font-medium text-[#6b6880] text-center border-r last:border-r-0 border-[#e8e6f0]/50">
                {d}
              </div>
            ))}
          </div>
          <div className="grid grid-cols-7">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={`empty-${i}`} className="h-24 border-r border-b border-[#e8e6f0]/50 bg-[#fafafe]" />
            ))}
            {dias.map((dia) => (
              <div
                key={dia}
                className={`h-24 border-r border-b border-[#e8e6f0]/50 p-1.5 ${
                  dia === 8 ? "bg-[#b8b5e0]/5" : ""
                }`}
              >
                <span className={`text-xs font-medium ${dia === 8 ? "text-[#8a85c0]" : "text-gray-700"}`}>
                  {dia}
                </span>
                <div className="mt-1 space-y-0.5">
                  {(eventos[dia] || []).map((ev, j) => (
                    <div
                      key={j}
                      className={`text-[9px] px-1.5 py-0.5 rounded border-l-2 truncate ${typeColors[ev.type]}`}
                    >
                      {ev.label}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Legend */}
        <div className="flex items-center gap-4 mt-3 text-xs text-[#6b6880]">
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#b8b5e0] block" /> Citas</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#b5e0c8] block" /> Declaraciones</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#e0b5b5] block" /> Recordatorios</span>
          <span className="flex items-center gap-1.5"><span className="w-2.5 h-2.5 rounded bg-[#d0cee0] block" /> Reuniones</span>
        </div>
      </div>
    </div>
  );
}
