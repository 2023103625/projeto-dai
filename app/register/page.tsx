"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Register() {
  const router = useRouter();

  const [nome, setNome] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [tipo, setTipo] = useState("trabalhador");

  const handleRegister = async () => {
    const res = await fetch("/api/auth/register", {
      method: "POST",
      headers: {"Content-Type": "application/json",},
      body: JSON.stringify({ nome, email, password, perfil: tipo.toUpperCase() }), 
    });

    const data = await res.json();

    if (res.ok) {
      alert("Conta criada!");
      router.push("/login");
    } else {
      alert(data.erro || "Erro ao criar conta"); 
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-900 text-white">

      <div className="bg-white text-green-900 p-8 rounded-2xl shadow-lg w-80">

        <h2 className="text-2xl font-bold text-center mb-4">Criar Conta</h2>

        <input placeholder="Nome"
          className="w-full p-2 mb-3 border rounded" onChange={(e) => setNome(e.target.value)}/>

        <input placeholder="Email" className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setEmail(e.target.value)}/>

        <input type="password" placeholder="Password" className="w-full p-2 mb-3 border rounded"
          onChange={(e) => setPassword(e.target.value)}/>

        <select className="w-full p-2 mb-4 border rounded" onChange={(e) => setTipo(e.target.value)}>
          <option value="gestor">Gestor</option>
          <option value="trabalhador">Trabalhador</option>
          <option value="tecnico">Técnico</option>
        </select>

        <button onClick={handleRegister}
          className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600">Criar Conta</button>

        <p className="text-sm mt-4 text-center">Já tens conta?{" "}
          <span className="text-orange-500 cursor-pointer" onClick={() => router.push("/login")}>Login</span>
        </p>

      </div>
    </div>
  );
}