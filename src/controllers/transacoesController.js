const transacoesService = require("../services/transacoesService");

function listar(req, res) {
  const transacoes = transacoesService.listar();
  res.json(transacoes);
}

function criar(req, res) {
  const { titulo, valor, tipo } = req.body;

  const novaTransacao = transacoesService.criar(titulo, valor, tipo);

  res.status(201).json(novaTransacao);
}

function atualizar(req, res) {
  const id = Number(req.params.id);
  const { titulo, valor, tipo } = req.body;

  const transacaoAtualizada = transacoesService.atualizar(id, titulo, valor, tipo);

  if (!transacaoAtualizada) {
    return res.status(404).json({ erro: "Transação não encontrada" });
  }

  res.json(transacaoAtualizada);
}

function deletar(req, res) {
  const id = Number(req.params.id);

  const removida = transacoesService.deletar(id);

  if (!removida) {
    return res.status(404).json({ erro: "Transação não encontrada" });
  }

  res.json({ mensagem: "Transação removida com sucesso" });
}

module.exports = {
  listar,
  criar,
  atualizar,
  deletar
};