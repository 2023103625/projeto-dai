"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import NovaParcelaModal from "@/components/NovaParcelaModal";
import HistoricoParcelaModal from "@/components/HistoricoParcelaModal";
import Sidebar from "@/components/Sidebar"; // <-- NOVO IMPORT DO MENU

// 1. Definir a estrutura do Rancho
interface Rancho {
  _id: string;
  nome: string;
}

// 2. Atualizar a estrutura da Parcela para incluir o Rancho alocado
interface Parcela {
  _id: string;
  nome: string;
  area: number;
  tipoCultura: string;
  estadoAtual: string;
  ranchoAlocado?: Rancho | string | null;
}

export default function ParcelasPage() {
  const [parcelas, setParcelas] = useState<Parcela[]>([]);
  const [ranchos, setRanchos] = useState<Rancho[]>([]);
  const [loading, setLoading] = useState(true);
  const [erro, setErro] = useState("");
  
  // Controlo de Janelas (Modais)
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [parcelaHistorico, setParcelaHistorico] = useState<Parcela | null>(null);
  
  // NOVO: Controlo do Menu Lateral
  const [open, setOpen] = useState(false); 
  const router = useRouter();

  // 3. Função para carregar Parcelas e Ranchos
  async function carregarDados() {
    const token = localStorage.getItem("token");

    if (!token) {
      setErro("Não tens sessão iniciada. Por favor, faz login.");
      setLoading(false);
      return;
    }

    try {
      const [resParcelas, resRanchos] = await Promise.all([
        fetch("/api/parcelas", { headers: { "Authorization": `Bearer ${token}` } }),
        fetch("/api/ranchos", { headers: { "Authorization": `Bearer ${token}` } })
      ]);

      if (!resParcelas.ok || !resRanchos.ok) {
        throw new Error("Erro ao carregar os dados. Token pode ter expirado.");
      }

      setParcelas(await resParcelas.json());
      setRanchos(await resRanchos.json());
    } catch (error: any) {
      setErro(error.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarDados();
  }, []);

  // 4. Função para alocar o rancho à parcela
  async function handleAlocarRancho(parcelaId: string, ranchoId: string) {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`/api/parcelas/${parcelaId}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({ ranchoAlocado: ranchoId || null }),
      });

      if (!res.ok) throw new Error("Erro ao alocar rancho.");
      carregarDados(); 
    } catch (error) {
      alert("Erro ou sem permissões para editar a alocação dos animais.");
    }
  }

  // Ecrãs de Carregamento e Erro (agora com o fundo bege #e6e1c5)
  if (loading) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#e6e1c5]">
        <p className="text-lg text-gray-700 font-semibold animate-pulse">A carregar os teus terrenos...</p>
      </div>
    );
  }

  if (erro) {
    return (
      <div className="flex h-screen items-center justify-center bg-[#e6e1c5]">
        <div className="bg-red-100 text-red-700 p-4 rounded-lg shadow">
          <p className="font-bold">Atenção:</p>
          <p>{erro}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#e6e1c5]">
      
      {/* HEADER (Igual à página do Gestor) */}
      <div className="bg-green-800 text-white flex justify-between items-center p-4 shadow-md relative z-30">
        <div className="flex items-center">
          <button onClick={() => setOpen(!open)} className="mr-4 text-2xl focus:outline-none hover:text-green-300 transition">☰</button>
          <h1 className="text-xl font-bold cursor-pointer" onClick={() => router.push("/gestor")}>AgroGestor</h1>
        </div>
        
        {/* Botão Nova Parcela agora Laranja */}
        <button
          onClick={() => setIsModalOpen(true)}
          className="bg-orange-500 hover:bg-orange-600 text-white font-bold py-1.5 px-3 md:px-4 rounded shadow transition text-sm md:text-base"
        >
          <span className="md:hidden">+ Parcela</span>
          <span className="hidden md:inline">+ Nova Parcela</span>
        </button>
      </div>

      {/* SIDEBAR (APARECE/DESAPARECE) */}
      {open && ( <div className="fixed inset-0 bg-black/30 z-40" onClick={() => setOpen(false)}/>)}
      <div className={`fixed top-0 left-0 h-full w-64 bg-green-800 text-white z-50 transform transition-transform duration-300 ${open ? "translate-x-0" : "-translate-x-full"}`}>
        <Sidebar />
      </div>

      {/* RENDERIZAÇÃO DOS MODAIS */}
      {isModalOpen && (
        <NovaParcelaModal onClose={() => setIsModalOpen(false)} onSuccess={carregarDados} />
      )}
      {parcelaHistorico && (
        <HistoricoParcelaModal 
          parcelaId={parcelaHistorico._id} 
          parcelaNome={parcelaHistorico.nome} 
          onClose={() => setParcelaHistorico(null)} 
        />
      )}

      {/* ÁREA PRINCIPAL DA PÁGINA */}
      <div className="p-4 md:p-6 max-w-7xl mx-auto">
        
        <div className="mb-6">
          <h2 className="text-2xl md:text-3xl font-bold text-gray-800">Gestão de Terrenos</h2>
          <p className="text-gray-600 mt-1 text-sm md:text-base">Acompanha o estado das tuas parcelas</p>
        </div>

        {/* Grelha de Cartões */}
        {parcelas.length === 0 ? (
          <div className="text-center p-12 bg-white/50 border-2 border-dashed border-gray-400 rounded-xl">
            <p className="text-gray-600 font-medium">Ainda não tens nenhuma parcela registada.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
            {parcelas.map((parcela) => {
              const ranchoSelecionadoId = typeof parcela.ranchoAlocado === 'object' && parcela.ranchoAlocado !== null 
                ? parcela.ranchoAlocado._id 
                : parcela.ranchoAlocado;

              return (
                <div
                  key={parcela._id}
                  className="bg-white rounded-xl shadow border border-gray-200 transition duration-200 overflow-hidden flex flex-col"
                >
                  <div className="p-4 md:p-5 border-b border-gray-100 bg-gray-50 flex justify-between items-center">
                    <h2 className="text-lg md:text-xl font-bold text-gray-800 truncate pr-2">{parcela.nome}</h2>
                    <span className="text-xs md:text-sm font-bold bg-green-100 text-green-800 py-1 px-2 rounded-md whitespace-nowrap">
                      {parcela.area} ha
                    </span>
                  </div>

                  <div className="p-4 md:p-5 space-y-3 flex-1">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">Cultura:</span>
                      <span className="font-medium text-gray-700 text-sm bg-gray-100 px-2 py-1 rounded">
                        {parcela.tipoCultura}
                      </span>
                    </div>

                    <div className="flex justify-between items-center">
                      <span className="text-gray-500 text-sm">Estado:</span>
                      <span className="font-medium text-gray-700 text-sm bg-yellow-100 px-2 py-1 rounded">
                        {parcela.estadoAtual}
                      </span>
                    </div>

                    <div className="mt-4 pt-4 border-t border-gray-100">
                      <label className="block text-xs font-bold text-gray-500 uppercase tracking-wider mb-2">
                        Animais a Pastar
                      </label>
                      <select
                        className="w-full bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg focus:ring-green-500 focus:border-green-500 block p-2.5 outline-none transition cursor-pointer"
                        value={(ranchoSelecionadoId as string) || ""}
                        onChange={(e) => handleAlocarRancho(parcela._id, e.target.value)}
                      >
                        <option value="">Nenhum animal nesta parcela</option>
                        {ranchos.map((rancho) => (
                          <option key={rancho._id} value={rancho._id}>
                             🐄 {rancho.nome}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="p-3 md:p-4 bg-gray-50 flex gap-2 border-t border-gray-100">
                    <button className="flex-1 bg-white border border-gray-300 text-gray-700 hover:bg-gray-100 font-semibold py-2 px-4 rounded-lg transition text-xs md:text-sm">
                      Editar
                    </button>
                    {/* Botão do Histórico agora é Laranja para destacar a ação */}
                    <button 
                      onClick={() => setParcelaHistorico(parcela)} 
                      className="flex-1 bg-orange-500 text-white hover:bg-orange-600 font-semibold py-2 px-4 rounded-lg transition text-xs md:text-sm shadow-sm">
                      Ver Histórico
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}