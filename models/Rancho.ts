import mongoose from "mongoose";

const RanchoSchema = new mongoose.Schema(
  {
    nome: {
      type: String,
      required: [true, "O nome do rancho é obrigatório (ex: Manada Principal)."],
    },
    tipoGado: {
      type: String,
      required: true,
      enum: ["Bovino Leiteiro", "Bovino Corte", "Ovino", "Caprino", "Suíno", "Outro"],
    },
    numeroCabecas: {
      type: Number,
      required: true,
      min: [1, "O rancho tem de ter pelo menos 1 animal."],
    },
    // Opcional: Saber a que parcela este rancho está alocado neste momento
    parcelaAtual: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parcela",
      default: null,
    }
  },
  { timestamps: true }
);

export default mongoose.models.Rancho || mongoose.model("Rancho", RanchoSchema);