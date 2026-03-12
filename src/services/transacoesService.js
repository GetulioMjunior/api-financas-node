let transacoes = [];
let idAtual = 1;

function listar() {
 return transacoes;
}

function criar(titulo, valor, tipo) {
 const nova = {
  id: idAtual++,
  titulo,
  valor,
  tipo
 };

 transacoes.push(nova);
 return nova;
}

function atualizar(id, titulo, valor, tipo) {
 const transacao = transacoes.find(t => t.id === id);

 if (!transacao) return null;

 transacao.titulo = titulo;
 transacao.valor = valor;
 transacao.tipo = tipo;

 return transacao;
}

function deletar(id) {
 const index = transacoes.findIndex(t => t.id === id);

 if (index === -1) return false;

 transacoes.splice(index, 1);
 return true;
}

module.exports = {
 listar,
 criar,
 atualizar,
 deletar
};