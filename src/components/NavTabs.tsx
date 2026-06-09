"use client";

import { useState } from "react";

const tabs = [
  { label: "Perfil", icon: "👤", active: true },
  { label: "M. SAT", icon: "📄", active: false },
  { label: "Comentarios", icon: "💬", active: false },
  { label: "Pagos Contables", icon: "💰", active: false },
];

export default function NavTabs() {
  const [activeTab, setActiveTab] = useState("Perfil");

  return (
    <div className="flex border-b border-[#e8e6f0]">
      {tabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => setActiveTab(tab.label)}
          className={`flex items-center gap-2 px-4 py-3 text-sm font-medium transition-colors relative ${
            activeTab === tab.label
              ? "text-[#8a85c0]"
              : "text-[#6b6880] hover:text-gray-700"
          }`}
        >
          <span className="text-base">{tab.icon}</span>
          <span>{tab.label}</span>
          {activeTab === tab.label && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#b8b5e0] rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
