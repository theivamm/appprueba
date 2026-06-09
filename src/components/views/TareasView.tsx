"use client";

const tareas = [
  { task: "Revisar declaración mensual - Pérez", assignee: "Francisco A.", due: "2026-06-10", status: "Pendiente" },
  { task: "Subir retenciones SAT - García", assignee: "María L.", due: "2026-06-12", status: "En proceso" },
  { task: "Contactar cliente - López", assignee: "Francisco A.", due: "2026-06-08", status: "Completada" },
  { task: "Generar factura enero - Ramírez", assignee: "Ana S.", due: "2026-06-15", status: "Pendiente" },
  { task: "Actualizar contrato - Hernández", assignee: "Francisco A.", due: "2026-06-09", status: "En proceso" },
  { task: "Revisión cálculo anual - Martínez", assignee: "María L.", due: "2026-06-20", status: "Pendiente" },
  { task: "Carga masiva de CFDI", assignee: "Sistema", due: "2026-06-07", status: "Completada" },
];

const statusColors: Record<string, string> = {
  "Pendiente": "bg-[#e0b5b5]/20 text-[#c08080]",
  "En proceso": "bg-[#b8b5e0]/20 text-[#8a85c0]",
  "Completada": "bg-[#b5e0c8]/30 text-[#5a9e78]",
};

export default function TareasView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Tareas</h2>
          <button className="px-4 py-1.5 rounded-lg bg-[#b8b5e0] text-white text-xs font-medium hover:bg-[#a5a2d0] transition-colors">
            + Nueva tarea
          </button>
        </div>
        <div className="space-y-2">
          {tareas.map((t, i) => (
            <div key={i} className="flex items-center gap-4 bg-white rounded-xl px-4 py-3 border border-[#e8e6f0]">
              <input type="checkbox" className="w-4 h-4 rounded border-[#d0cee0] accent-[#b8b5e0]" />
              <div className="flex-1 min-w-0">
                <p className="text-sm text-gray-800">{t.task}</p>
                <p className="text-xs text-[#6b6880] mt-0.5">
                  {t.assignee} · {t.due}
                </p>
              </div>
              <span className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${statusColors[t.status]}`}>
                {t.status}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
