"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await fetch("/api/auth/login", {
      method: "POST",
      headers: {"Content-Type": "application/json",},
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (res.ok) {// GUARDAR SESSÃO
        localStorage.setItem("token", data.token);
        localStorage.setItem("perfil", data.utilizador.perfil);
        alert("Login com sucesso!");

        const perfil = data.utilizador.perfil;

      // REDIRECIONAMENTO POR TIPO DE UTILIZADOR
      if (perfil === "GESTOR") router.push("/gestor");
      else if (perfil === "TRABALHADOR") router.push("/trabalhador");
      else if (perfil === "TECNICO") router.push("/tecnico");

    } else {
      alert(data.message || "Erro no login");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-900 text-white">

      <div className="bg-white text-green-900 p-8 rounded-2xl shadow-lg w-80">

        <h2 className="text-2xl font-bold text-center mb-4">Iniciar Sessão</h2>

        <input type="email" placeholder="Email" className="w-full p-2 mb-3 border rounded" 
        onChange={(e) => setEmail(e.target.value)}/>

        <input type="password" placeholder="Password"
          className="w-full p-2 mb-4 border rounded" onChange={(e) => setPassword(e.target.value)}/>

        <button onClick={handleLogin}
          className="w-full bg-orange-500 text-white py-2 rounded hover:bg-orange-600">Entrar</button>

        <p className="text-sm mt-4 text-center">Não tens conta?{" "}
          <span className="text-orange-500 cursor-pointer" onClick={() => router.push("/register")}>Criar conta</span>
        </p>

      </div>
    </div>
  );
}