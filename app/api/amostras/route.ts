import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import AmostraSolo from "@/models/AmostraSolo";
import jwt from "jsonwebtoken";

// GET: Buscar histórico de uma parcela (passando ?parcelaId=...)
export async function GET(req: Request) {
  try {
    // 1. Verificação de Segurança
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    }
    jwt.verify(authHeader.split(" ")[1], process.env.JWT_SECRET || "fallback");

    // 2. Extrair o ID da parcela do URL
    const { searchParams } = new URL(req.url);
    const parcelaId = searchParams.get("parcelaId");

    if (!parcelaId) {
      return NextResponse.json({ erro: "ID da parcela é obrigatório." }, { status: 400 });
    }

    await connectDB();
    
    // 3. Buscar as amostras ordenadas da mais recente para a mais antiga
    const amostras = await AmostraSolo.find({ parcela: parcelaId }).sort({ data: -1 });
    
    return NextResponse.json(amostras, { status: 200 });
  } catch (error) {
    return NextResponse.json({ erro: "Erro ao buscar amostras." }, { status: 500 });
  }
}

// POST: Criar nova amostra de solo
export async function POST(req: Request) {
  try {
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    }
    const token = authHeader.split(" ")[1];
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "fallback") as { perfil: string };

    // Tanto GESTOR como TECNICO podem inserir amostras
    if (decoded.perfil !== "GESTOR" && decoded.perfil !== "TECNICO") {
      return NextResponse.json({ erro: "Sem permissão para registar amostras." }, { status: 403 });
    }

    await connectDB();
    const body = await req.json();
    const novaAmostra = await AmostraSolo.create(body);
    
    return NextResponse.json(novaAmostra, { status: 201 });
  } catch (error: any) {
    return NextResponse.json({ erro: error.message || "Erro ao criar amostra." }, { status: 500 });
  }
}