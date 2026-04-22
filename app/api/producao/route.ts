import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Producao from "@/models/Producao";
import jwt from "jsonwebtoken";

// GET: Buscar os últimos registos de produção
export async function GET(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    }
    jwt.verify(authHeader.split(" ")[1], process.env.JWT_SECRET || "fallback");

    await connectDB();
    
    // Traz as produções ordenadas das mais recentes para as mais antigas
    const producoes = await Producao.find().sort({ data: -1 }).limit(10);
    
    return NextResponse.json(producoes, { status: 200 });
  } catch (error) {
    return NextResponse.json({ erro: "Erro ao buscar produção." }, { status: 500 });
  }
}

// POST: Registar nova produção
export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback") as { perfil: string };

    // Apenas Gestores e Trabalhadores deveriam registar produções do dia a dia
    if (decoded.perfil !== "GESTOR" && decoded.perfil !== "TRABALHADOR") {
      return NextResponse.json({ erro: "Sem permissão para registar produção." }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();
    const novaProducao = await Producao.create(body);
    
    return NextResponse.json(novaProducao, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ erro: error.message || "Erro ao registar produção." }, { status: 500 });
  }
}