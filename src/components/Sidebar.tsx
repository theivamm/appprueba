"use client";

const allItems = [
  { icon: "✉️", label: "Mensajes", notifications: 10 },
  { icon: "📝", label: "Tareas", notifications: 5 },
  { icon: "👤", label: "Perfil", notifications: 0 },
  { icon: "📊", label: "Dashboard", notifications: 0 },
  { icon: "📅", label: "Calendario", notifications: 0 },
  { icon: "👥", label: "Clientes", notifications: 0 },
  { icon: "📋", label: "Reportes", notifications: 0 },
  { icon: "🔧", label: "Herramientas", notifications: 0 },
  { icon: "⚙️", label: "Configuraciones", notifications: 0 },
];

export default function Sidebar({
  activeView,
  onViewChange,
  isMobileOpen,
  onMobileClose,
}: {
  activeView: string;
  onViewChange: (label: string) => void;
  isMobileOpen?: boolean;
  onMobileClose?: () => void;
}) {
  const handleClick = (label: string) => {
    onViewChange(label);
    onMobileClose?.();
  };

  return (
    <>
      {/* Desktop sidebar */}
      <aside className="hidden md:flex w-16 bg-white border-r border-[#e8e6f0] flex-col items-center py-4 gap-1 shrink-0 shadow-[1px_0_3px_-2px_rgba(0,0,0,0.05)]">
        {allItems.map((item, idx) => (
          <button
            key={item.label}
            onClick={() => onViewChange(item.label)}
            className={`relative w-10 h-10 flex items-center justify-center rounded-xl text-lg transition-colors ${
              activeView === item.label
                ? "bg-[#b8b5e0]/15 text-[#8a85c0]"
                : "text-[#6b6880] hover:bg-[#f5f5f8]"
            }`}
            title={item.label}
          >
            {item.icon}
            {idx === 1 && <div className="w-8 border-t border-[#e8e6f0] my-2 absolute top-11" />}
            {item.notifications > 0 && (
              <span className="absolute -top-0.5 -right-0.5 w-4.5 h-4.5 rounded-full bg-[#e0b5b5] text-white text-[9px] font-bold flex items-center justify-center">
                {item.notifications}
              </span>
            )}
            {activeView === item.label && (
              <span className="absolute left-0 w-0.5 h-5 bg-[#b8b5e0] rounded-full" />
            )}
          </button>
        ))}
      </aside>

      {/* Mobile drawer */}
      {isMobileOpen && (
        <>
          <div className="fixed inset-0 bg-black/30 z-40 md:hidden" onClick={onMobileClose} />
          <aside className="fixed left-0 top-0 bottom-0 w-64 bg-white z-50 md:hidden flex flex-col py-4 shadow-xl">
            <div className="flex items-center justify-between px-4 mb-4">
              <span className="text-sm font-semibold text-gray-800">Navegación</span>
              <button onClick={onMobileClose} className="text-[#6b6880] p-1">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>
            {allItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleClick(item.label)}
                className={`flex items-center gap-3 px-4 py-3 text-sm transition-colors ${
                  activeView === item.label
                    ? "bg-[#b8b5e0]/15 text-[#8a85c0] font-medium"
                    : "text-[#6b6880] hover:bg-[#f5f5f8]"
                }`}
              >
                <span className="text-lg relative">
                  {item.icon}
                  {item.notifications > 0 && (
                    <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#e0b5b5] text-white text-[8px] font-bold flex items-center justify-center">
                      {item.notifications}
                    </span>
                  )}
                </span>
                <span>{item.label}</span>
              </button>
            ))}
          </aside>
        </>
      )}
    </>
  );
}
