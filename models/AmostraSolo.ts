import mongoose from "mongoose";

const AmostraSoloSchema = new mongoose.Schema(
  {
    parcela: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Parcela",
      required: [true, "A amostra tem de estar associada a uma parcela."],
    },
    data: {
      type: Date,
      required: true,
      default: Date.now,
    },
    ph: {
      type: Number,
      required: true,
      min: [0, "O pH não pode ser negativo."],
      max: [14, "O pH máximo é 14."],
    },
    azoto: {
      type: Number,
      required: true,
      min: 0,
    },
    fosforo: {
      type: Number,
      required: true,
      min: 0,
    },
  },
  { timestamps: true }
);

export default mongoose.models.AmostraSolo || mongoose.model("AmostraSolo", AmostraSoloSchema);