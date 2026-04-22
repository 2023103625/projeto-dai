"use client";

import React, { useState } from "react";

interface Props {
  onClose: () => void;
  onSuccess: () => void;
}

export default function NovaProducaoModal({ onClose, onSuccess }: Props) {
  const [tipo, setTipo] = useState("");
  const [quantidade, setQuantidade] = useState("");
  const [unidade, setUnidade] = useState("Litros");
  
  const [submetendo, setSubmetendo] = useState(false);
  const [erro, setErro] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmetendo(true);
    setErro("");

    const token = localStorage.getItem("token");

    try {
      const res = await fetch("/api/producao", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${token}`,
        },
        body: JSON.stringify({
          tipo,
          quantidade: Number(quantidade),
          unidade,
        }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.erro || "Erro ao registar produção.");
      }

      alert("Produção registada com sucesso!");
      onSuccess(); // Avisa a página que correu bem
      onClose();   // Fecha o modal
    } catch (err: any) {
      setErro(err.message);
    } finally {
      setSubmetendo(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/60 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-2xl shadow-xl w-full max-w-md overflow-hidden animate-in fade-in zoom-in duration-200">
        
        <div className="p-5 border-b border-gray-100 flex justify-between items-center bg-gray-50">
          <h2 className="text-xl font-bold text-gray-800">🚜 Registar Produção</h2>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-700 text-2xl leading-none">&times;</button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {erro && <div className="p-3 bg-red-50 text-red-600 rounded text-sm">{erro}</div>}

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">O que foi produzido?</label>
            <input 
              type="text" 
              required 
              placeholder="Ex: Leite de Vaca, Lã, Milho..."
              className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-green-500"
              value={tipo} 
              onChange={(e) => setTipo(e.target.value)} 
            />
          </div>

          <div className="flex gap-4">
            <div className="flex-1">
              <label className="block text-sm font-medium text-gray-700 mb-1">Quantidade</label>
              <input 
                type="number" 
                required 
                min="0.1" 
                step="0.1"
                placeholder="Ex: 500"
                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-green-500"
                value={quantidade} 
                onChange={(e) => setQuantidade(e.target.value)} 
              />
            </div>
            
            <div className="w-1/3">
              <label className="block text-sm font-medium text-gray-700 mb-1">Unidade</label>
              <select 
                className="w-full border border-gray-300 rounded-lg p-2.5 outline-none focus:ring-2 focus:ring-green-500 bg-white"
                value={unidade} 
                onChange={(e) => setUnidade(e.target.value)}
              >
                <option value="Litros">Litros</option>
                <option value="Kg">Kg</option>
                <option value="Toneladas">Toneladas</option>
                <option value="Unidades">Unidades</option>
              </select>
            </div>
          </div>

          <div className="pt-4 flex gap-3">
            <button type="button" onClick={onClose} className="flex-1 bg-gray-100 text-gray-700 font-bold py-3 rounded-lg hover:bg-gray-200 transition">
              Cancelar
            </button>
            <button type="submit" disabled={submetendo} className="flex-1 bg-green-600 text-white font-bold py-3 rounded-lg hover:bg-green-700 transition">
              {submetendo ? "A guardar..." : "Guardar Registo"}
            </button>
          </div>
        </form>

      </div>
    </div>
  );
}