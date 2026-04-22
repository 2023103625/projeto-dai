import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Rancho from "@/models/Rancho";
import jwt from "jsonwebtoken";

// GET: Listar todos os ranchos
export async function GET(req: Request) {
  try {
    // 1. Verificar Autenticação
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    }
    const token = authHeader.split(" ")[1];
    jwt.verify(token, process.env.JWT_SECRET || "super_secreta_chave_agrogestor_2026_mudar_em_producao");

    // 2. Buscar dados
    await connectDB();
    // O .populate("parcelaAtual", "nome") faz uma "magia" do MongoDB: 
    // Em vez de devolver apenas o ID da parcela, vai buscar o Nome dela à outra tabela!
    const ranchos = await Rancho.find().populate("parcelaAtual", "nome");
    
    return NextResponse.json(ranchos, { status: 200 });
  } catch (error) {
    return NextResponse.json({ erro: "Erro ao buscar ranchos." }, { status: 500 });
  }
}

// POST: Criar um novo rancho (Apenas GESTOR)
export async function POST(req: Request) {
  try {
    // 1. Verificar Autenticação e Perfil
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "super_secreta_chave_agrogestor_2026_mudar_em_producao") as { perfil: string };

    if (decoded.perfil !== "GESTOR") {
      return NextResponse.json({ erro: "Apenas GESTORES podem registar animais." }, { status: 403 });
    }

    // 2. Criar Rancho
    await connectDB();
    const body = await req.json();
    const novoRancho = await Rancho.create(body);
    
    return NextResponse.json(novoRancho, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ erro: error.message || "Erro ao criar rancho." }, { status: 500 });
  }
}