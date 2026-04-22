"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";

export default function GestorPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false); //menu

  useEffect(() => {
    const token = localStorage.getItem("token");
    const perfil = localStorage.getItem("perfil");

    if (!token || perfil !== "GESTOR") {
      router.push("/login");} 
      else {setLoading(false);}
  }, []);

  //   a evita  bug pk aparecia e apagava a pagina
  if (loading) return <p>Carregando...</p>;


  return (
    <div className="min-h-screen bg-[#e6e1c5]">

      {/* HEADER */}
      <div className="bg-green-800 text-white flex items-center p-4">

        {/* BOTÃO MENU */}
        <button onClick={() => setOpen(!open)} className="mr-4 text-2xl">☰</button>

        <h1 className="text-xl font-bold">AgroGestor</h1>
      </div>

      {/* SIDEBAR (APARECE/DESAPARECE) */}
      {open && ( <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setOpen(false)}/>)}

        {/* SIDEBAR FULL HEIGHT */}
        <div className={`fixed top-0 left-0 h-full w-64 bg-green-800 text-white z-50 transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}`}>
          <Sidebar />
        </div>


      {/* INICIO */}
      <div className="flex-1 bg-[#e6e1c5] p-6">

        <h2 className="text-2xl font-bold mb-2">Olá José!</h2>

        <p className="mb-6">Visão geral da exploração</p>

        {/* PARTE 1 */}
        <div className="bg-white p-4 rounded-xl shadow mb-4">
          <div className="flex justify-between">
            <div>
              <h3 className="font-bold">Produtividade Gado Leiteiro</h3>
              <p className="text-gray-500 text-sm">Produtividade Atual</p>
            </div>
            <span className="text-red-500">-15%</span>
          </div>

          <p className="text-3xl mt-2">2268 litros</p>

          <button className="bg-orange-500 text-white px-4 py-1 rounded mt-2">Histórico</button>
        </div>

        {/* PARTE 2 */}
        <div className="bg-white p-4 rounded-xl shadow mb-4">
          <h3 className="font-bold">⚠️ Alerta de tarefas</h3>

          <p className="text-2xl">30% Tarefas atrasadas</p>

          <button className="bg-orange-500 text-white px-4 py-1 rounded mt-2">Ver Tarefas</button>
        </div>

        {/* PARTE 3 */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-bold">💡 Sugestão AgroGestor</h3>

          <p>Reorganizar tarefas da equipa</p>

          <button className="bg-orange-500 text-white px-4 py-1 rounded mt-2">Ver detalhes</button>
        </div>

      </div>
    </div>
  );
}