"use client";

const clientes = [
  { name: "Lorenzo Galván López", rfc: "GALL831127UE8", status: "Activo", asesor: "Francisco A.", desde: "2024" },
  { name: "María Fernández García", rfc: "FEGM890123XYZ", status: "Activo", asesor: "María L.", desde: "2023" },
  { name: "Juan Pérez López", rfc: "PEJL850512ABC", status: "Activo", asesor: "Francisco A.", desde: "2025" },
  { name: "Ana García Martínez", rfc: "GAGL920831DEF", status: "Nuevo", asesor: "Francisco A.", desde: "2026" },
  { name: "Carlos López Sánchez", rfc: "LOSC780415GHI", status: "Inactivo", asesor: "María L.", desde: "2022" },
  { name: "Sofía Martínez Ruiz", rfc: "MARS950628JKL", status: "Activo", asesor: "Ana S.", desde: "2024" },
  { name: "Roberto Hernández Díaz", rfc: "HEDR880312MNO", status: "Activo", asesor: "Francisco A.", desde: "2023" },
  { name: "Laura Sánchez Torres", rfc: "SATL910504PQR", status: "Inactivo", asesor: "María L.", desde: "2021" },
];

const statusColors: Record<string, string> = {
  "Activo": "bg-[#b5e0c8]/30 text-[#5a9e78]",
  "Nuevo": "bg-[#b8b5e0]/20 text-[#8a85c0]",
  "Inactivo": "bg-gray-100 text-gray-500",
};

export default function ClientesView() {
  return (
    <div className="flex-1 flex flex-col min-w-0 overflow-y-auto scrollbar-thin">
      <div className="p-5">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-800">Clientes</h2>
          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="text"
                placeholder="Buscar cliente..."
                className="w-56 px-4 py-2 rounded-xl border border-[#e8e6f0] bg-white text-sm text-gray-800 placeholder:text-[#a8a5b8]"
              />
            </div>
            <button className="px-4 py-2 rounded-xl bg-[#b8b5e0] text-white text-xs font-medium hover:bg-[#a5a2d0] transition-colors">
              + Nuevo cliente
            </button>
          </div>
        </div>

        <div className="bg-white rounded-xl border border-[#e8e6f0] overflow-hidden">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-[#fafafe] border-b border-[#e8e6f0]">
                <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Nombre</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">RFC</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Asesor</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Desde</th>
                <th className="text-left px-4 py-3 text-xs font-medium text-[#6b6880]">Estatus</th>
              </tr>
            </thead>
            <tbody>
              {clientes.map((c, i) => (
                <tr key={i} className="border-b border-[#e8e6f0]/50 hover:bg-[#fafafe] transition-colors cursor-pointer">
                  <td className="px-4 py-3 text-gray-800 font-medium">{c.name}</td>
                  <td className="px-4 py-3 text-[#6b6880]">{c.rfc}</td>
                  <td className="px-4 py-3 text-[#6b6880]">{c.asesor}</td>
                  <td className="px-4 py-3 text-[#6b6880]">{c.desde}</td>
                  <td className="px-4 py-3">
                    <span className={`px-2.5 py-1 rounded-lg text-[10px] font-medium ${statusColors[c.status]}`}>
                      {c.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="flex items-center justify-between mt-3 text-xs text-[#6b6880]">
          <span>Mostrando 8 de 24 clientes</span>
          <div className="flex items-center gap-2">
            <button className="px-3 py-1 rounded-lg bg-[#f5f5f8] hover:bg-[#e8e6f0] transition-colors">Anterior</button>
            <span className="px-2 py-1 rounded-lg bg-[#b8b5e0]/15 text-[#8a85c0] font-medium">1</span>
            <button className="px-3 py-1 rounded-lg hover:bg-[#f5f5f8] transition-colors">2</button>
            <button className="px-3 py-1 rounded-lg hover:bg-[#f5f5f8] transition-colors">3</button>
            <button className="px-3 py-1 rounded-lg bg-[#f5f5f8] hover:bg-[#e8e6f0] transition-colors">Siguiente</button>
          </div>
        </div>
      </div>
    </div>
  );
}
