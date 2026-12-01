const mongoose = require('mongoose');

const transacaoSchema = new mongoose.Schema(
  {
    descricao: {
      type: String,
      required: [true, 'Descrição é obrigatória'],
      trim: true,
    },
    tipo: {
      type: String,
      enum: ['receita', 'despesa'],
      required: [true, 'Tipo é obrigatório'],
    },
    categoria: {
      type: String,
      required: [true, 'Categoria é obrigatória'],
      trim: true,
    },
    valor: {
      type: Number,
      required: [true, 'Valor é obrigatório'],
      min: [0.01, 'Valor deve ser maior que zero'],
    },
    data: {
      type: Date,
      required: [true, 'Data é obrigatória'],
      default: Date.now,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Transacao', transacaoSchema);