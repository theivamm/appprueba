"use client";

import { useState } from "react";

interface UploadZoneProps {
  title: string;
  icon: string;
  hint: string;
  accepted: string;
}

export default function UploadZone({ title, icon, hint, accepted }: UploadZoneProps) {
  const [file, setFile] = useState<{ name: string; date: string } | null>(
    title === "CER" ? { name: "160515_...", date: "2024-01-15" } : null
  );

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0];
    if (f) {
      setFile({
        name: f.name.length > 12 ? f.name.substring(0, 12) + "..." : f.name,
        date: new Date().toISOString().split("T")[0].replace(/-/g, ""),
      });
    }
  };

  return (
    <div className="flex-1 bg-white border border-dashed border-[#d0cee0] rounded-xl p-4 flex flex-col items-center justify-center gap-2 min-h-[140px]">
      <span className="text-2xl">{icon}</span>
      <p className="text-sm font-medium text-gray-700">Arrastra .{title}</p>
      <p className="text-xs text-[#6b6880] text-center">{hint}</p>
      <label className="mt-1 px-4 py-1.5 rounded-lg bg-[#f5f5f8] text-xs font-medium text-[#6b6880] border border-[#e8e6f0] cursor-pointer hover:bg-[#e8e6f0] transition-colors">
        Subir archivo
        <input type="file" accept={accepted} onChange={handleFileChange} className="hidden" />
      </label>
      {file && (
        <div className="flex items-center gap-1.5 text-xs text-gray-700 mt-1 bg-[#f0fef4] px-3 py-1.5 rounded-lg">
          <span className="text-gray-500">
            {title}: {file.name}
          </span>
          <span className="text-green-600">✔️</span>
          <span className="text-[#6b6880] text-[10px]">{file.date}</span>
        </div>
      )}
    </div>
  );
}
