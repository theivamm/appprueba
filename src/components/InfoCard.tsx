"use client";

interface InfoCardProps {
  title: string;
  icon: string;
  children: React.ReactNode;
}

export default function InfoCard({ title, icon, children }: InfoCardProps) {
  return (
    <div className="bg-white border border-[#e8e6f0] rounded-xl p-4">
      <h3 className="text-sm font-semibold text-gray-800 mb-3 flex items-center gap-2">
        <span>{icon}</span>
        {title}
      </h3>
      <div className="space-y-3">{children}</div>
    </div>
  );
}

export function Field({ label, value, placeholder, type = "text", children }: {
  label: string;
  value?: string;
  placeholder?: string;
  type?: "text" | "select";
  children?: React.ReactNode;
}) {
  return (
    <div className="flex items-center gap-3 text-sm">
      <span className="text-[#6b6880] w-28 shrink-0">{label}:</span>
      {type === "select" ? (
        children || (
          <select className="flex-1 px-3 py-1.5 rounded-lg border border-[#e8e6f0] bg-white text-sm text-gray-800">
            <option value="">{placeholder || "Seleccione uno"}</option>
            {label === "Origen" && (
              <>
                <option value="web">Web</option>
                <option value="referido">Referido</option>
                <option value="llamada">Llamada en frío</option>
              </>
            )}
            {label === "Estatus" && (
              <>
                <option value="conta-terminada" selected>Conta terminada</option>
                <option value="en-proceso">En proceso</option>
                <option value="pendiente">Pendiente</option>
              </>
            )}
            {label === "Embudo" && (
              <>
                <option value="no">No</option>
                <option value="si">Sí</option>
              </>
            )}
          </select>
        )
      ) : (
        <input
          type="text"
          defaultValue={value}
          placeholder={placeholder}
          className="flex-1 px-3 py-1.5 rounded-lg border border-[#e8e6f0] bg-white text-sm text-gray-800 placeholder:text-[#a8a5b8]"
        />
      )}
    </div>
  );
}
