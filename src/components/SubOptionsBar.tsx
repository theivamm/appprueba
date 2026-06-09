"use client";

const allOptions = [
  { icon: "💬", label: "Textos Pre." },
  { icon: "📤", label: "Subir Retenciones" },
  { icon: "⬇️", label: "Descargas" },
  { icon: "🎫", label: "Tickets" },
  { icon: "🧮", label: "Cálculo" },
  { icon: "📅", label: "Anuales" },
  { icon: "📊", label: "Cálculo Anual" },
  { icon: "🏢", label: "Activos Fijos" },
];

export default function SubOptionsBar({
  activeSubView,
  onSubViewChange,
}: {
  activeSubView: string;
  onSubViewChange: (label: string) => void;
}) {
  return (
    <div className="flex flex-wrap gap-1">
      {allOptions.map((opt) => (
        <button
          key={opt.label}
          onClick={() => onSubViewChange(activeSubView === opt.label ? "" : opt.label)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
            activeSubView === opt.label
              ? "bg-[#b8b5e0]/15 text-[#8a85c0]"
              : "text-[#6b6880] hover:bg-[#f5f5f8]"
          }`}
        >
          <span>{opt.icon}</span>
          <span>{opt.label}</span>
        </button>
      ))}
    </div>
  );
}
