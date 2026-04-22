"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Sidebar from "@/components/Sidebar";
import NovaProducaoModal from "@/components/NovaProducaoModal"; // 1. NOVO IMPORT

export default function GestorPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(true);
  const [open, setOpen] = useState(false); //menu
  
  // 2. NOVO ESTADO PARA O MODAL DE PRODUÇÃO
  const [isProducaoModalOpen, setIsProducaoModalOpen] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    const perfil = localStorage.getItem("perfil");

    if (!token || perfil !== "GESTOR") {
      router.push("/login");
    } else {
      setLoading(false);
    }
  }, [router]);

  // a evita bug pk aparecia e apagava a pagina
  if (loading) return <p>Carregando...</p>;

  return (
    <div className="min-h-screen bg-[#e6e1c5]">

      {/* HEADER - Mudei para justify-between para o botão ficar à direita */}
      <div className="bg-green-800 text-white flex justify-between items-center p-4">
        
        <div className="flex items-center">
          {/* BOTÃO MENU */}
          <button onClick={() => setOpen(!open)} className="mr-4 text-2xl">☰</button>
          <h1 className="text-xl font-bold">AgroGestor</h1>
        </div>

        {/* 3. NOVO BOTÃO DE REGISTO RÁPIDO */}
        <button 
          onClick={() => setIsProducaoModalOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-1.5 px-3 md:px-4 rounded shadow transition text-sm md:text-base"
        >
          <span className="md:hidden">+ Registo</span>
          <span className="hidden md:inline">+ Nova Produção</span>
        </button>

      </div>

      {/* 4. RENDERIZAR O MODAL AQUI */}
      {isProducaoModalOpen && (
        <NovaProducaoModal 
          onClose={() => setIsProducaoModalOpen(false)} 
          onSuccess={() => {
            // No futuro, se quisermos atualizar o gráfico de litros aqui, chamamos a função
            console.log("Produção registada!"); 
          }} 
        />
      )}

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
          <h3 className="font-bold">Alerta de tarefas</h3>

          <p className="text-2xl">30% Tarefas atrasadas</p>

          <button className="bg-orange-500 text-white px-4 py-1 rounded mt-2">Ver Tarefas</button>
        </div>

        {/* PARTE 3 */}
        <div className="bg-white p-4 rounded-xl shadow">
          <h3 className="font-bold">Sugestão AgroGestor</h3>

          <p>Reorganizar tarefas da equipa</p>

          <button className="bg-orange-500 text-white px-4 py-1 rounded mt-2">Ver detalhes</button>
        </div>

      </div>
    </div>
  );
}