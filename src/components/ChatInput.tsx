"use client";

export default function ChatInput() {
  return (
    <div className="border-t border-[#e8e6f0] bg-white p-3">
      <div className="flex items-center gap-2 bg-[#f5f5f8] rounded-xl px-4 py-2.5">
        <button className="text-[#6b6880] hover:text-gray-700 transition-colors" title="Adjuntar">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21.44 11.05l-9.19 9.19a6 6 0 01-8.49-8.49l9.19-9.19a4 4 0 015.66 5.66l-9.2 9.19a2 2 0 01-2.83-2.83l8.49-8.48" />
          </svg>
        </button>
        <button className="text-[#6b6880] hover:text-gray-700 transition-colors" title="Micrófono">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 1a3 3 0 00-3 3v8a3 3 0 006 0V4a3 3 0 00-3-3z" />
            <path d="M19 10v2a7 7 0 01-14 0v-2" />
            <line x1="12" y1="19" x2="12" y2="23" />
            <line x1="8" y1="23" x2="16" y2="23" />
          </svg>
        </button>
        <input
          type="text"
          placeholder="Escribe un mensaje..."
          className="flex-1 bg-transparent text-sm text-gray-800 placeholder:text-[#a8a5b8] border-none focus:outline-none"
        />
        <button className="w-8 h-8 rounded-full bg-[#b8b5e0] flex items-center justify-center text-white hover:bg-[#a5a2d0] transition-colors shrink-0" title="Enviar">
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="22" y1="2" x2="11" y2="13" />
            <polygon points="22 2 15 22 11 13 2 9 22 2" />
          </svg>
        </button>
      </div>
      <div className="flex items-center gap-2 mt-2 text-[10px] text-[#6b6880]">
        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0110 0v4" />
        </svg>
        <span>Ventana de 24h cerrada. Solo puedes enviar plantillas de mensaje.</span>
      </div>
    </div>
  );
}
