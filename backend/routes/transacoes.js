const express = require('express');
const Transacao = require('../models/Transacao');

const router = express.Router();

// Converte erros do Mongoose/MongoDB em respostas HTTP adequadas
function tratarErro(res, erro) {
  if (erro.name === 'ValidationError') {
    return res.status(400).json({ erro: erro.message });
  }
  if (erro.name === 'CastError') {
    return res.status(400).json({ erro: 'ID inválido' });
  }
  return res.status(500).json({ erro: erro.message });
}

// GET /api/transacoes/resumo -> receitas, despesas e saldo
// (precisa vir ANTES da rota /:id)
router.get('/resumo', async (req, res) => {
  try {
    const totais = await Transacao.aggregate([
      { $group: { _id: '$tipo', total: { $sum: '$valor' } } },
    ]);
    const receitas = totais.find((t) => t._id === 'receita')?.total || 0;
    const despesas = totais.find((t) => t._id === 'despesa')?.total || 0;
    res.json({ receitas, despesas, saldo: receitas - despesas });
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// GET /api/transacoes?tipo=&categoria= -> lista com filtros opcionais
router.get('/', async (req, res) => {
  try {
    const filtro = {};
    if (req.query.categoria) filtro.categoria = req.query.categoria;
    if (req.query.tipo) filtro.tipo = req.query.tipo;
    const transacoes = await Transacao.find(filtro).sort({ data: -1 });
    res.json(transacoes);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// GET /api/transacoes/:id -> uma movimentação
router.get('/:id', async (req, res) => {
  try {
    const transacao = await Transacao.findById(req.params.id);
    if (!transacao) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.json(transacao);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// POST /api/transacoes -> cria
router.post('/', async (req, res) => {
  try {
    const nova = await Transacao.create(req.body);
    res.status(201).json(nova);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// PUT /api/transacoes/:id -> atualiza
router.put('/:id', async (req, res) => {
  try {
    const atualizada = await Transacao.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });
    if (!atualizada) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.json(atualizada);
  } catch (erro) {
    tratarErro(res, erro);
  }
});

// DELETE /api/transacoes/:id -> remove
router.delete('/:id', async (req, res) => {
  try {
    const removida = await Transacao.findByIdAndDelete(req.params.id);
    if (!removida) return res.status(404).json({ erro: 'Transação não encontrada' });
    res.json({ mensagem: 'Transação removida com sucesso' });
  } catch (erro) {
    tratarErro(res, erro);
  }
});

module.exports = router;