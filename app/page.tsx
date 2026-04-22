"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#EAE7D6] flex flex-col">

      {/* HEADER */}
      <header className="bg-green-800 text-white px-6 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl font-bold">AgroGestor</h1>
          <p className="text-xs">Gestão inteligente</p>
          </div>

        <button onClick={() => router.push("/register")} className="bg-orange-500 px-4 py-2 rounded">Criar Conta</button>
      </header>

      {/* HERO */}
      <main className="flex flex-1 items-center justify-center px-6">
        <div className="max-w-xl text-center">

          {/* LOGO */}
          <div className="flex justify-center mb-6">
            <img src="/logo.png"alt="AgroGestor"className="w-32 md:w-40"/>
          </div>

          {/* TEXTO */}
          <h2 className="text-3xl font-bold text-green-900">Pare de gerir no papel!</h2>

          <p className="text-orange-500 text-xl mt-2">Comece a decidir com dados</p>

          <p className="mt-4 text-gray-700">Organize terrenos, tarefas e produção com uma solução simples e inteligente</p>

          {/* BOTÕES Iniciar e registar */}
          <div className="mt-6 flex flex-col gap-3">

            <button onClick={() => router.push("/login")}
              className="bg-green-800 text-white py-3 rounded">Iniciar Sessão</button>

            <button onClick={() => router.push("/register")}
              className="bg-orange-500 text-white py-3 rounded">Criar Conta</button>

          </div>
        </div>
      </main>
    </div>
  );
}