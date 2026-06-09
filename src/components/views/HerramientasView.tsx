"use client";

const herramientas = [
  {
    name: "Calculadora de ISR",
    desc: "Calcula el ISR anual y mensual con base en la tabla vigente.",
    icon: "🧮",
  },
  {
    name: "Generador de CFDI",
    desc: "Crea y envía comprobantes fiscales digitales por Internet.",
    icon: "📃",
  },
  {
    name: "Validador RFC",
    desc: "Verifica la estructura y homoclave de cualquier RFC.",
    icon: "✅",
  },
  {
    name: "Conversor de divisas",
    desc: "Tipo de cambio actualizado para facturación internacional.",
    icon: "💱",
  },
  {
    name: "Plantillas de mensajes",
    desc: "Gestiona y crea plantillas para WhatsApp Business API.",
    icon: "💬",
  },
  {
    name: "Carga masiva SAT",
    desc: "Sube múltiples documentos fiscales al portal del SAT.",
    icon: "📤",
  },
  {
    name: "Reporte de vencimientos",
    desc: "Visualiza obligaciones fiscales próximas a vencer.",
    icon: "⏰",
  },
  {
    name: "Simulador de pagos",
    desc: "Estima pagos mensuales y anuales de impuestos.",
    icon: "📊",
  },
];

export default function HerramientasView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5">
        <h2 className="text-lg font-semibold text-gray-800 mb-4">Herramientas</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {herramientas.map((h, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-[#e8e6f0] p-4 hover:border-[#b8b5e0]/40 hover:shadow-sm transition-all cursor-pointer"
            >
              <span className="text-2xl block mb-2">{h.icon}</span>
              <p className="text-sm font-semibold text-gray-800">{h.name}</p>
              <p className="text-xs text-[#6b6880] mt-1 leading-relaxed">{h.desc}</p>
              <button className="mt-3 px-3 py-1 rounded-lg text-[10px] font-medium text-[#8a85c0] bg-[#b8b5e0]/10 hover:bg-[#b8b5e0]/20 transition-colors">
                Abrir →
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
