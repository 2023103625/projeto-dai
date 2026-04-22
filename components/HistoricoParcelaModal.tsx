"use client";

import React, { useEffect, useState } from "react";

// Definir o formato dos dados da Amostra
interface Amostra {
  _id: string;
  data: string;
  ph: number;
  azoto: number;
  fosforo: number;
}

interface Props {
  parcelaId: string;
  parcelaNome: string;
  onClose: () => void;
}

export default function HistoricoParcelaModal({ parcelaId, parcelaNome, onClose }: Props) {
  const [amostras, setAmostras] = useState<Amostra[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Estados para o formulário
  const [ph, setPh] = useState("");
  const [azoto, setAzoto] = useState("");
  const [fosforo, setFosforo] = useState("");
  const [submetendo, setSubmetendo] = useState(false);
  const [erro, setErro] = useState("");

  // Carregar o histórico da base de dados
  async function carregarHistorico() {
    const token = localStorage.getItem("token");
    try {
      const res = await fetch(`/api/amostras?parcelaId=${parcelaId}`, {
        headers: { "Authorization": `Bearer ${token}` }
      });
      if (!res.ok) throw new Error("Erro ao carregar histórico.");
      const dados = await res.json();
      setAmostras(dados);
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    carregarHistorico();
  }, [parcelaId]);

  // Submeter nova amostra (Critério de Aceitação US02)
  const handleRegistarAmostra = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmetendo(true);
    setErro("");
    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/amostras", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`
        },
        // Enviamos o ID da parcela juntamente com os dados químicos
        body: JSON.stringify({
          parcela: parcelaId,
          ph: Number(ph),
          azoto: Number(azoto),
          fosforo: Number(fosforo)
        })
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.erro || "Erro ao guardar amostra.");
      }

      // Limpar formulário
      setPh(""); setAzoto(""); setFosforo("");
      // Recarregar histórico para a nova amostra aparecer IMEDIATAMENTE na timeline
      await carregarHistorico();
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setSubmetendo(false);
    }
  };

  // Função para formatar a data para formato Português
  const formatarData = (dataIso: string) => {
    return new Date(dataIso).toLocaleDateString("pt-PT", {
      day: "2-digit", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit"
    });
  };

  // Avaliar a saúde do Solo pelo pH
  const getCorPh = (valorPh: number) => {
    if (valorPh < 5.5) return "text-red-600 bg-red-100"; // Muito ácido
    if (valorPh > 8.0) return "text-red-600 bg-red-100"; // Muito alcalino
    return "text-green-700 bg-green-100"; // Saudável
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden animate-in fade-in zoom-in duration-200">
        
        {/* Cabeçalho */}
        <div className="p-5 border-b border-gray-200 flex justify-between items-center bg-gray-50">
          <div>
            <h2 className="text-xl font-bold text-gray-800">Histórico de Solo</h2>
            <p className="text-gray-500 text-sm">Terreno: <span className="font-semibold text-green-700">{parcelaNome}</span></p>
          </div>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-3xl leading-none">&times;</button>
        </div>

        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          
          {/* Lado Esquerdo: Formulário */}
          <div className="w-full md:w-1/3 border-r border-gray-200 p-6 bg-white overflow-y-auto">
            <h3 className="font-bold text-gray-700 mb-4 flex items-center gap-2">
              🧪 Nova Amostra
            </h3>
            <form onSubmit={handleRegistarAmostra} className="space-y-4">
              {erro && <div className="text-red-600 text-sm bg-red-50 p-3 rounded">{erro}</div>}
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Nível de pH (0-14)</label>
                <input type="number" step="0.1" required min="0" max="14"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-green-500 outline-none"
                  value={ph} onChange={(e) => setPh(e.target.value)} placeholder="Ex: 6.5" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Azoto (N) mg/kg</label>
                <input type="number" required min="0"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-green-500 outline-none"
                  value={azoto} onChange={(e) => setAzoto(e.target.value)} placeholder="Ex: 120" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Fósforo (P) mg/kg</label>
                <input type="number" required min="0"
                  className="w-full border border-gray-300 rounded-lg p-2.5 focus:ring-2 focus:ring-green-500 outline-none"
                  value={fosforo} onChange={(e) => setFosforo(e.target.value)} placeholder="Ex: 45" />
              </div>

              <button type="submit" disabled={submetendo}
                className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg shadow transition mt-2">
                {submetendo ? "A registar..." : "Registar Amostra"}
              </button>
            </form>
          </div>

          {/* Lado Direito: Linha do Tempo (Timeline) */}
          <div className="w-full md:w-2/3 p-6 bg-gray-50 overflow-y-auto">
            <h3 className="font-bold text-gray-700 mb-6">📅 Linha do Tempo</h3>
            
            {loading ? (
              <p className="text-gray-500 animate-pulse">A carregar registos...</p>
            ) : amostras.length === 0 ? (
              <div className="text-center p-8 border-2 border-dashed border-gray-300 rounded-lg">
                <p className="text-gray-500">Ainda não existem análises de solo para este terreno.</p>
              </div>
            ) : (
              <div className="relative border-l-2 border-green-200 ml-3 space-y-8">
                {amostras.map((amostra, index) => (
                  <div key={amostra._id} className="relative pl-6">
                    {/* Ponto na Timeline */}
                    <div className="absolute w-4 h-4 bg-green-500 rounded-full -left-[9px] top-1 border-2 border-white shadow"></div>
                    
                    {/* Cartão da Amostra */}
                    <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
                      <div className="flex justify-between items-start mb-2">
                        <span className="text-sm font-bold text-gray-500">{formatarData(amostra.data)}</span>
                        {index === 0 && <span className="bg-orange-100 text-orange-700 text-xs font-bold px-2 py-1 rounded">Mais Recente</span>}
                      </div>
                      
                      <div className="grid grid-cols-3 gap-2 mt-3">
                        <div className="bg-gray-50 p-2 rounded text-center border border-gray-100">
                          <p className="text-xs text-gray-500 uppercase font-bold">pH</p>
                          <p className={`text-lg font-bold rounded mt-1 ${getCorPh(amostra.ph)}`}>{amostra.ph}</p>
                        </div>
                        <div className="bg-gray-50 p-2 rounded text-center border border-gray-100">
                          <p className="text-xs text-gray-500 uppercase font-bold">Azoto</p>
                          <p className="text-lg font-bold text-gray-700 mt-1">{amostra.azoto}</p>
                        </div>
                        <div className="bg-gray-50 p-2 rounded text-center border border-gray-100">
                          <p className="text-xs text-gray-500 uppercase font-bold">Fósforo</p>
                          <p className="text-lg font-bold text-gray-700 mt-1">{amostra.fosforo}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
          
        </div>
      </div>
    </div>
  );
}