"use client";

import { useRouter } from "next/navigation";

export default function Sidebar() {
  const router = useRouter();

  return (
    <div className="w-64 bg-green-800 text-white p-4 flex flex-col h-full">

      <h1 className="text-xl font-bold mb-6">AgroGestor</h1>

      <ul className="space-y-4 flex-1">
        <li onClick={() => router.push("/gestor")} className="cursor-pointer hover:text-green-300 transition">Dashboard</li>
        <li onClick={() => router.push("/parcelas")} className="cursor-pointer hover:text-green-300 transition">Parcelas</li>
        <li onClick={() => router.push("/producao")} className="cursor-pointer hover:text-green-300 transition">Produção</li>
        <li onClick={() => router.push("/equipa")} className="cursor-pointer hover:text-green-300 transition">Equipa</li>
        <li onClick={() => router.push("/tarefas")} className="cursor-pointer hover:text-green-300 transition">Tarefas</li>
        <li onClick={() => router.push("/definicoes")} className="cursor-pointer hover:text-green-300 transition">⚙️ Definições</li>
      </ul>

      {/* LOGOUT */}
      <button
        onClick={() => {
          localStorage.removeItem("token");
          localStorage.removeItem("perfil");
          router.push("/login");
        }}
        className="bg-red-500 hover:bg-red-600 font-bold transition mt-6 py-2 rounded w-full">
        Logout
      </button>

    </div>
  );
}