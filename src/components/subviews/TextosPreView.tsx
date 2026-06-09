const plantillas = [
  { name: "Recordatorio pago mensual", preview: "✨ Recordatorio importante {nombre}. Es momento de realizar tu contabilidad de este mes...", category: "Pagos" },
  { name: "Solicitud de documentos", preview: "📎 Hola {nombre}, para continuar con tu declaración necesitamos que nos envíes...", category: "Documentos" },
  { name: "Confirmación de cita", preview: "✅ Confirmamos tu cita para el día {fecha} a las {hora}...", category: "Citas" },
  { name: "Aviso de vencimiento", preview: "⏰ Tu declaración del mes {mes} está próxima a vencer...", category: "Alertas" },
  { name: "Factura enviada", preview: "🧾 Te hemos enviado tu factura correspondiente a...", category: "Facturación" },
  { name: "Saludo inicial", preview: "👋 ¡Hola {nombre}! Bienvenido a Altos Contable...", category: "General" },
];

export default function TextosPreView() {
  return (
    <div>
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>💬</span> Textos Predefinidos
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {plantillas.map((p, i) => (
          <div key={i} className="bg-white border border-[#e8e6f0] rounded-xl p-4 hover:border-[#b8b5e0]/40 transition-colors cursor-pointer">
            <div className="flex items-center justify-between mb-2">
              <p className="text-sm font-medium text-gray-800">{p.name}</p>
              <span className="text-[10px] font-medium text-[#8a85c0] bg-[#b8b5e0]/10 px-2 py-0.5 rounded-full">{p.category}</span>
            </div>
            <p className="text-xs text-[#6b6880] leading-relaxed line-clamp-2">{p.preview}</p>
            <button className="mt-2 text-[10px] font-medium text-[#8a85c0] hover:underline">Usar plantilla →</button>
          </div>
        ))}
      </div>
    </div>
  );
}
