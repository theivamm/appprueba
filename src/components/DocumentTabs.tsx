"use client";

import { useState } from "react";

const docTabs = [
  { label: "Certificados SAT", active: true },
  { label: "C. Fiscal", active: false },
  { label: "Opi. Cump.", active: false },
];

export default function DocumentTabs() {
  const [activeTab, setActiveTab] = useState("Certificados SAT");

  return (
    <div className="flex border-b border-[#e8e6f0] mt-4">
      {docTabs.map((tab) => (
        <button
          key={tab.label}
          onClick={() => setActiveTab(tab.label)}
          className={`px-4 py-2.5 text-xs font-medium transition-colors relative ${
            activeTab === tab.label
              ? "text-[#8a85c0]"
              : "text-[#6b6880] hover:text-gray-700"
          }`}
        >
          {tab.label}
          {activeTab === tab.label && (
            <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#b8b5e0] rounded-full" />
          )}
        </button>
      ))}
    </div>
  );
}
