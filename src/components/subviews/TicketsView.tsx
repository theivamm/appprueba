const tickets = [
  { id: "TKT-001", issue: "Error al cargar CFDI", status: "Abierto", priority: "Alta", date: "2026-06-05" },
  { id: "TKT-002", issue: "Actualización de datos fiscales", status: "En proceso", priority: "Media", date: "2026-06-03" },
  { id: "TKT-003", issue: "Problema con firma electrónica", status: "Resuelto", priority: "Alta", date: "2026-05-28" },
  { id: "TKT-004", issue: "Solicitud de factura retroactiva", status: "Abierto", priority: "Baja", date: "2026-05-25" },
  { id: "TKT-005", issue: "Duda sobre cálculo de ISR", status: "Resuelto", priority: "Media", date: "2026-05-20" },
  { id: "TKT-006", issue: "Error en plataforma Meta API", status: "En proceso", priority: "Alta", date: "2026-06-07" },
];

const statusColors: Record<string, string> = {
  "Abierto": "bg-[#e0b5b5]/20 text-[#c08080]",
  "En proceso": "bg-[#b8b5e0]/20 text-[#8a85c0]",
  "Resuelto": "bg-[#b5e0c8]/30 text-[#5a9e78]",
};

const priorityColors: Record<string, string> = {
  "Alta": "text-[#c08080]",
  "Media": "text-[#8a85c0]",
  "Baja": "text-[#6b6880]",
};

export default function TicketsView() {
  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-sm font-semibold text-gray-800 flex items-center gap-2">
          <span>🎫</span> Tickets de soporte
        </h3>
        <button className="px-4 py-1.5 rounded-lg bg-[#b8b5e0] text-white text-xs font-medium hover:bg-[#a5a2d0] transition-colors">+ Nuevo ticket</button>
      </div>
      <div className="space-y-2">
        {tickets.map((t, i) => (
          <div key={i} className="flex items-center gap-3 bg-white border border-[#e8e6f0] rounded-xl px-4 py-3 hover:border-[#d0cee0] transition-colors cursor-pointer">
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <p className="text-sm font-medium text-gray-800">{t.issue}</p>
                <span className={`text-[10px] font-medium ${priorityColors[t.priority]}`}>· {t.priority}</span>
              </div>
              <div className="flex items-center gap-2 mt-0.5">
                <span className="text-[10px] text-[#6b6880]">{t.id}</span>
                <span className="text-[10px] text-[#6b6880]">· {t.date}</span>
              </div>
            </div>
            <span className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${statusColors[t.status]}`}>{t.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
