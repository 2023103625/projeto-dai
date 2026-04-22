"use client";

import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();

  return (
    <div className="w-64 bg-green-800 text-white p-4 flex flex-col">

      <h1 className="text-xl font-bold mb-6">AgroGestor</h1>

      <ul className="space-y-4 flex-1">
        <li onClick={() => router.push("/gestor")} className="cursor-pointer">🏠 Dashboard</li>
        <li onClick={() => router.push("/terrenos")} className="cursor-pointer">🌱 Terrenos</li>
        <li onClick={() => router.push("/producao")} className="cursor-pointer">📊 Produção</li>
        <li onClick={() => router.push("/equipa")} className="cursor-pointer">👥 Equipa</li>
        <li onClick={() => router.push("/tarefas")} className="cursor-pointer">📋 Tarefas</li>
        <li onClick={() => router.push("/definicoes")} className="cursor-pointer">⚙️ Definições</li>
      </ul>

      {/* LOGOUT */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("perfil");
          router.push("/login");
        }}
        className="bg-red-500 mt-6 py-2 rounded">Logout</button>

    </div>
  );
}