"use client";

const stats = [
  { label: "Clientes activos", value: "24", change: "+3", icon: "👥" },
  { label: "Declaraciones mes", value: "18", change: "5 pend.", icon: "📄" },
  { label: "Tareas completadas", value: "12/15", change: "80%", icon: "✅" },
  { label: "Ingresos del mes", value: "$45,200", change: "+12%", icon: "💰" },
];

const actividad = [
  { action: "Declaración mensual - Pérez completada", time: "Hace 15 min" },
  { action: "Nuevo cliente registrado: Ana García", time: "Hace 1 hora" },
  { action: "Recordatorio enviado a López", time: "Hace 2 horas" },
  { action: "Retenciones SAT actualizadas", time: "Hace 3 horas" },
  { action: "Pago recibido - Martínez", time: "Hace 5 horas" },
];

export default function DashboardView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5 space-y-5">
        <h2 className="text-lg font-semibold text-gray-800">Dashboard</h2>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#e8e6f0] p-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xl">{s.icon}</span>
                <span className="text-xs font-medium text-green-600 bg-green-50 px-2 py-0.5 rounded-full">
                  {s.change}
                </span>
              </div>
              <p className="text-2xl font-bold text-gray-800">{s.value}</p>
              <p className="text-xs text-[#6b6880]">{s.label}</p>
            </div>
          ))}
        </div>

        {/* Activity Feed */}
        <div className="bg-white rounded-xl border border-[#e8e6f0] p-4">
          <h3 className="text-sm font-semibold text-gray-800 mb-3">Actividad reciente</h3>
          <div className="space-y-3">
            {actividad.map((a, i) => (
              <div key={i} className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-[#b8b5e0] shrink-0" />
                <div className="flex-1 min-w-0">
                  <p className="text-sm text-gray-700">{a.action}</p>
                </div>
                <span className="text-[10px] text-[#6b6880] shrink-0">{a.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Clients */}
        <div className="bg-white rounded-xl border border-[#e8e6f0] p-4">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm font-semibold text-gray-800">Clientes recientes</h3>
            <button className="text-xs text-[#8a85c0] font-medium hover:underline">Ver todos</button>
          </div>
          <table className="w-full text-sm">
            <thead>
              <tr className="text-xs text-[#6b6880] border-b border-[#e8e6f0]">
                <th className="text-left py-2 font-medium">Nombre</th>
                <th className="text-left py-2 font-medium">RFC</th>
                <th className="text-left py-2 font-medium">Estatus</th>
              </tr>
            </thead>
            <tbody>
              {[
                { name: "María Fernández", rfc: "FEGM890123", status: "Activo" },
                { name: "Juan Pérez", rfc: "PEJL850512", status: "Activo" },
                { name: "Ana García", rfc: "GAGL920831", status: "Nuevo" },
              ].map((c, i) => (
                <tr key={i} className="border-b border-[#e8e6f0]/50">
                  <td className="py-2.5 text-gray-800">{c.name}</td>
                  <td className="py-2.5 text-[#6b6880]">{c.rfc}</td>
                  <td className="py-2.5">
                    <span className={`px-2 py-0.5 rounded-full text-[10px] font-medium ${
                      c.status === "Activo" ? "bg-[#b5e0c8]/30 text-[#5a9e78]" : "bg-[#b8b5e0]/20 text-[#8a85c0]"
                    }`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
