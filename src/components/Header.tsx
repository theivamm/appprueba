"use client";

import { useAuth } from "@/context/AuthContext";

export default function Header({
  onMenuClick,
  onChatToggle,
}: {
  onMenuClick?: () => void;
  onChatToggle?: () => void;
}) {
  const { user } = useAuth();

  return (
    <header className="h-14 md:h-16 bg-white border-b border-[#e8e6f0] flex items-center justify-between px-3 md:px-6 shrink-0">
      {/* Mobile menu + Left */}
      <div className="flex items-center gap-2 md:gap-3">
        <button onClick={onMenuClick} className="md:hidden text-[#6b6880] p-1" title="Menú">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <line x1="3" y1="6" x2="21" y2="6" /><line x1="3" y1="12" x2="21" y2="12" /><line x1="3" y1="18" x2="21" y2="18" />
          </svg>
        </button>
        <div className="w-8 h-8 md:w-9 md:h-9 rounded-full bg-[#b8b5e0] flex items-center justify-center text-white text-xs font-bold border-2 border-[#b8b5e0]/50 shrink-0">
          {user?.initials}
        </div>
        <div className="hidden xs:block md:block">
          <p className="text-sm font-semibold text-gray-800 truncate max-w-[140px] md:max-w-none">{user?.name}</p>
          <p className="text-xs text-[#6b6880] hidden md:block">RFC: {user?.rfc}</p>
        </div>
      </div>

      {/* Center: Secondary info - hidden on mobile */}
      <div className="hidden md:flex items-center gap-3 text-xs text-[#6b6880]">
        <span className="bg-[#f5f5f8] px-3 py-1.5 rounded-lg">Contraseña: N/A</span>
        <span className="text-[#d0cee0]">|</span>
        <span>Mes: --</span>
        <span className="text-[#d0cee0]">|</span>
        <span>Año: --</span>
      </div>

      {/* Right */}
      <div className="flex items-center gap-2">
        <div className="hidden md:flex items-center gap-3 bg-[#fafafe] border border-[#e8e6f0] rounded-xl px-4 py-2">
          <div className="w-8 h-8 rounded-full bg-[#d0cee0] flex items-center justify-center text-white text-xs font-bold shrink-0">
            {user?.initials}
          </div>
          <div>
            <p className="text-sm font-medium text-gray-800 leading-tight">{user?.name}</p>
            <p className="text-xs text-[#6b6880]">• Meta API</p>
          </div>
        </div>
        <button onClick={onChatToggle} className="md:hidden w-8 h-8 rounded-full bg-[#b8b5e0]/15 flex items-center justify-center text-[#8a85c0]" title="Chat">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
          </svg>
        </button>
      </div>
    </header>
  );
}
