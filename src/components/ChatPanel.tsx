"use client";

import ChatMessage from "./ChatMessage";
import ChatInput from "./ChatInput";

const messages = [
  {
    sender: "client" as const,
    text: "Hola! Quisiera saber cómo van mis declaraciones de este mes.",
    time: "2026-06-01 19:40:43",
  },
  {
    sender: "agent" as const,
    text: "¡Hola Lorenzo! Claro, déjame revisar el estatus de tus declaraciones.",
    time: "2026-06-01 19:41:15",
  },
  {
    sender: "client" as const,
    text: "Gracias, también me podrías recordar cuándo es el próximo pago? 😊",
    time: "2026-06-01 19:42:00",
  },
  {
    sender: "agent" as const,
    text: "✨ Recordatorio importante Lorenzo Galván López.\nEs momento de realizar tu contabilidad de este mes. Ingresa a nuestra plataforma para más detalles.",
    time: "2026-06-01 19:43:22",
    isTemplate: true,
    link: "https://www.altoscontable.com/miconta",
    linkText: "https://www.altoscontable.com/miconta",
  },
  {
    sender: "client" as const,
    text: "Perfecto, muchas gracias! 🙌",
    time: "2026-06-01 19:44:10",
  },
];

export default function ChatPanel({
  isMobileOpen,
  onMobileClose,
}: {
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}) {
  const content = (
    <>
      {/* Chat Header */}
      <div className="h-14 md:h-16 border-b border-[#e8e6f0] flex items-center justify-between px-3 md:px-4 shrink-0">
        <div className="flex items-center gap-2">
          <button onClick={onMobileClose} className="md:hidden text-[#6b6880] p-1 mr-1" title="Cerrar">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <div className="w-8 h-8 rounded-full bg-[#b8b5e0] flex items-center justify-center text-white text-xs font-bold shrink-0">
            LGL
          </div>
          <div>
            <p className="text-sm font-semibold text-gray-800 leading-tight">Lorenzo Galván López</p>
            <p className="text-[11px] text-green-500">• Meta API</p>
          </div>
        </div>
        <div className="hidden md:flex items-center gap-2 text-[#6b6880]">
          <button className="hover:text-gray-700" title="Documento">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/></svg>
          </button>
          <button className="hover:text-gray-700" title="Buscar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>
          </button>
          <button className="hover:text-gray-700" title="Email">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><polyline points="22,6 12,13 2,6"/></svg>
          </button>
          <button className="hover:text-gray-700" title="Enviar">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>
          </button>
          <button className="hover:text-gray-700" title="Estado">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M22 11.08V12a10 10 0 11-5.93-9.14"/><polyline points="22 4 12 14.01 9 11.01"/></svg>
          </button>
          <button className="hover:text-gray-700" title="Más opciones">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/></svg>
          </button>
        </div>
        <button onClick={onMobileClose} className="md:hidden text-xs font-medium text-[#8a85c0]">Cerrar</button>
      </div>

      {/* Messages */}
      <div
        className="flex-1 overflow-y-auto p-3 md:p-4 scrollbar-thin"
        style={{ backgroundImage: "radial-gradient(circle at 1px 1px, #e8e6f0 1px, transparent 0)", backgroundSize: "20px 20px" }}
      >
        {messages.map((msg, i) => (
          <ChatMessage key={i} {...msg} />
        ))}
      </div>

      {/* Input */}
      <ChatInput />
    </>
  );

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:flex w-[340px] bg-white border-l border-[#e8e6f0] flex-col shrink-0">
        {content}
      </div>

      {/* Mobile overlay */}
      {isMobileOpen && (
        <div className="fixed inset-0 bg-white z-50 md:hidden flex flex-col">
          {content}
        </div>
      )}
    </>
  );
}
