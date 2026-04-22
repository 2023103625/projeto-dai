import mongoose from "mongoose";

const ProducaoSchema = new mongoose.Schema(
  {
    tipo: {
      type: String,
      required: [true, "O tipo de produção é obrigatório (ex: Leite, Milho, Lã)."],
    },
    quantidade: {
      type: Number,
      required: true,
      min: [0, "A quantidade não pode ser negativa."],
    },
    unidade: {
      type: String,
      required: true,
      enum: ["Litros", "Kg", "Toneladas", "Unidades"],
    },
    data: {
      type: Date,
      required: true,
      default: Date.now,
    },
    // Opcional: Saber de que Parcela/Rancho veio, se aplicável
    parcelaOrigem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parcela",
      default: null,
    }
  },
  { timestamps: true }
);

export default mongoose.models.Producao || mongoose.model("Producao", ProducaoSchema);