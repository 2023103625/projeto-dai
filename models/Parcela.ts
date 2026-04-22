import mongoose from "mongoose";

const ParcelaSchema = new mongoose.Schema({
  nome: {
    type: String,
    required: true,
  },

  coordenadas: {
    type: String, // depois podes evoluir para GeoJSON
  },

  area: {
    type: Number,
    required: true,
  },

  estadoAtual: {
    type: String,
    enum: ["Semeado", "Em Crescimento", "Colheita", "Repouso"],
    required: true,
  },

  tipoCultura: {
    type: String,
    enum: ["Milho", "Trigo", "Pastagem", "Outro"],
    required: true,
  },
  
  // -------- NOVO: LIGAÇÃO AOS ANIMAIS (ÉPICO 2) --------
  ranchoAlocado: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Rancho", // Tem de ser exatamente igual ao nome que demos no export do modelo Rancho
    default: null,
  }

}, { timestamps: true });

export default mongoose.models.Parcela || mongoose.model("Parcela", ParcelaSchema);