"use client";

const secciones = [
  {
    title: "Perfil de usuario",
    icon: "👤",
    items: [
      { label: "Nombre", value: "Francisco Arellano", type: "text" },
      { label: "Correo", value: "francisco@altoscontable.com", type: "text" },
      { label: "Rol", value: "Administrador", type: "text" },
    ],
  },
  {
    title: "Notificaciones",
    icon: "🔔",
    items: [
      { label: "Correo electrónico", value: "Sí", type: "toggle" },
      { label: "WhatsApp", value: "Sí", type: "toggle" },
      { label: "Recordatorios 24h", value: "No", type: "toggle" },
    ],
  },
  {
    title: "Integraciones",
    icon: "🔗",
    items: [
      { label: "Meta API", value: "Conectado", type: "status", status: "success" },
      { label: "SAT", value: "Conectado", type: "status", status: "success" },
      { label: "Contpaq", value: "Desconectado", type: "status", status: "error" },
    ],
  },
];

export default function ConfiguracionesView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5 space-y-4">
        <h2 className="text-lg font-semibold text-gray-800">Configuraciones</h2>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
          {secciones.map((sec, i) => (
            <div key={i} className="bg-white rounded-xl border border-[#e8e6f0] p-4">
              <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
                <span>{sec.icon}</span>
                {sec.title}
              </h3>
              <div className="space-y-3">
                {sec.items.map((item, j) => (
                  <div key={j} className="flex items-center justify-between text-sm">
                    <span className="text-[#6b6880]">{item.label}</span>
                    {item.type === "toggle" && (
                      <div className={`w-9 h-5 rounded-full flex items-center px-0.5 transition-colors ${
                        item.value === "Sí" ? "bg-[#b8b5e0] justify-end" : "bg-[#d0cee0] justify-start"
                      }`}>
                        <div className="w-4 h-4 rounded-full bg-white shadow-sm" />
                      </div>
                    )}
                    {item.type === "text" && (
                      <span className="text-gray-800 font-medium text-xs">{item.value}</span>
                    )}
                    {item.type === "status" && (
                      <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${
                        (item as { label: string; value: string; type: string; status: string }).status === "success"
                          ? "bg-[#b5e0c8]/30 text-[#5a9e78]"
                          : "bg-[#e0b5b5]/20 text-[#c08080]"
                      }`}>
                        {item.value}
                      </span>
                    )}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Danger Zone */}
        <div className="bg-white rounded-xl border border-[#e0b5b5]/30 p-4">
          <h3 className="text-sm font-semibold text-[#c08080] mb-2">Zona de peligro</h3>
          <p className="text-xs text-[#6b6880] mb-3">Acciones irreversibles. Ten cuidado.</p>
          <div className="flex gap-2">
            <button className="px-4 py-2 rounded-lg border border-[#e0b5b5]/50 text-xs font-medium text-[#c08080] hover:bg-[#e0b5b5]/10 transition-colors">
              Cerrar sesión
            </button>
            <button className="px-4 py-2 rounded-lg bg-[#e0b5b5]/20 text-xs font-medium text-[#c08080] hover:bg-[#e0b5b5]/30 transition-colors">
              Eliminar cuenta
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
