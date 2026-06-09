"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function LoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState(false);
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!password.trim()) {
      setError(true);
      return;
    }
    login(password);
    router.push("/dashboard");
  };

  return (
    <div className="flex flex-1 items-center justify-center bg-[#f5f5f8] min-h-screen">
      <div className="w-full max-w-sm bg-white rounded-2xl shadow-lg p-8 mx-4">
        <div className="flex flex-col items-center mb-8">
          <div className="w-16 h-16 rounded-full bg-[#b8b5e0] flex items-center justify-center text-white text-xl font-bold mb-4">
            AC
          </div>
          <h1 className="text-xl font-semibold text-gray-800">Altos Contable</h1>
          <p className="text-sm text-gray-500 mt-1">Inicia sesión para continuar</p>
        </div>
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label className="text-sm font-medium text-gray-700">Contraseña</label>
          <input
            type="password"
            value={password}
            onChange={(e) => { setPassword(e.target.value); setError(false); }}
            placeholder="Ingresa tu contraseña..."
            className="w-full px-4 py-3 rounded-xl border border-[#e8e6f0] bg-white text-sm text-gray-800 placeholder:text-[#a8a5b8] focus:border-[#b8b5e0] focus:ring-2 focus:ring-[#b8b5e0]/30 transition-all"
            autoFocus
          />
          {error && (
            <p className="text-xs text-[#e0b5b5]">La contraseña es obligatoria</p>
          )}
          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#b8b5e0] text-white font-medium text-sm hover:bg-[#a5a2d0] transition-colors"
          >
            Entrar
          </button>
        </form>
        <p className="text-xs text-center text-gray-400 mt-6">
          Entorno de pruebas — cualquier contraseña funciona
        </p>
      </div>
    </div>
  );
}
