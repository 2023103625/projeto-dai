import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongoose";
import Parcela from "@/models/Parcela";
import jwt from "jsonwebtoken";

// PUT: Atualizar uma parcela existente (ex: para alocar um rancho)
export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    // 1. Verificar Autenticação
    const authHeader = req.headers.get("authorization");
    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      return NextResponse.json({ erro: "Não autorizado." }, { status: 401 });
    }
    const token = authHeader.split(" ")[1];
    
    // Validar token e garantir que é um GESTOR
    const decoded = jwt.verify(token, process.env.JWT_SECRET || "super_secreta_chave_agrogestor_2026_mudar_em_producao") as { perfil: string };
    if (decoded.perfil !== "GESTOR") {
      return NextResponse.json({ erro: "Apenas GESTORES podem editar parcelas." }, { status: 403 });
    }

    // 2. Extrair o ID do URL
    const { id } = await params;

    // 3. Atualizar na Base de Dados
    await connectDB();
    const body = await req.json();

    // Encontra a parcela pelo ID e atualiza com os dados recebidos (ex: ranchoAlocado: "id_do_rancho")
    const parcelaAtualizada = await Parcela.findByIdAndUpdate(
      id,
      body,
      { new: true } // O "new: true" faz com que o mongoose devolva o objeto já atualizado
    ).populate("ranchoAlocado"); // Traz os detalhes do rancho em vez de apenas o ID

    if (!parcelaAtualizada) {
      return NextResponse.json({ erro: "Parcela não encontrada." }, { status: 404 });
    }

    return NextResponse.json(parcelaAtualizada, { status: 200 });

  } catch (error: any) {
    console.error("Erro ao atualizar parcela:", error);
    return NextResponse.json({ erro: "Erro interno ao atualizar a parcela." }, { status: 500 });
  }
}