"use client";

const mensajes = [
  { from: "María Fernández", preview: "Hola, ¿cómo van mis declaraciones?", time: "10:32", unread: true },
  { from: "Juan Pérez", preview: "Gracias por el recordatorio", time: "09:15", unread: true },
  { from: "Ana García", preview: "¿Podemos agendar una llamada?", time: "Ayer", unread: false },
  { from: "Carlos López", preview: "Ya subí los documentos solicitados", time: "Ayer", unread: false },
  { from: "Sofía Martínez", preview: "Confirmo mi cita para el jueves", time: "23/05", unread: true },
  { from: "Roberto Hernández", preview: "¿Cuál es el estatus de mi trámite?", time: "22/05", unread: false },
  { from: "Laura Sánchez", preview: "Recibí el contrato, gracias", time: "21/05", unread: false },
  { from: "Pedro Ramírez", preview: "Necesito factura de enero", time: "20/05", unread: true },
];

export default function MensajesView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Mensajes</h2>
          <div className="flex items-center gap-2 text-xs text-[#6b6880]">
            <button className="px-3 py-1.5 rounded-lg bg-[#b8b5e0]/15 text-[#8a85c0] font-medium">Todos</button>
            <button className="px-3 py-1.5 rounded-lg hover:bg-[#f5f5f8]">No leídos</button>
          </div>
        </div>
        <div className="space-y-1">
          {mensajes.map((msg, i) => (
            <div
              key={i}
              className="flex items-center gap-3 px-4 py-3 rounded-xl hover:bg-white transition-colors cursor-pointer border border-transparent hover:border-[#e8e6f0]"
            >
              <div className="w-10 h-10 rounded-full bg-[#b8b5e0] flex items-center justify-center text-white text-sm font-bold shrink-0">
                {msg.from.split(" ").map(w => w[0]).join("").slice(0, 2)}
              </div>
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-medium text-gray-800">{msg.from}</p>
                  <span className="text-[10px] text-[#6b6880]">{msg.time}</span>
                </div>
                <p className="text-xs text-[#6b6880] truncate">{msg.preview}</p>
              </div>
              {msg.unread && (
                <span className="w-2.5 h-2.5 rounded-full bg-[#b8b5e0] shrink-0" />
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
