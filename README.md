# API de Controle Financeiro

API REST para gerenciamento de receitas e despesas.

Este projeto foi desenvolvido para praticar conceitos de backend com *Node.js, **Express* e organização em camadas (*Routes, Controllers e Services*).

## Funcionalidades

- Criar transação
- Listar transações
- Atualizar transação
- Deletar transação
- Cálculo de saldo

## Tecnologias utilizadas

- Node.js
- Express
- JavaScript
- REST API
- Arquitetura em camadas (Routes / Controllers / Services)

## Rotas da API

### Criar transação

POST /transacoes

Exemplo de requisição:

json
{
 "titulo": "salario",
 "valor": 5000,
 "tipo": "receita"
}


Exemplo de resposta:

json
{
 "id": 1,
 "titulo": "salario",
 "valor": 5000,
 "tipo": "receita"
}


### Listar transações

GET /transacoes

### Atualizar transação

PUT /transacoes/:id

### Deletar transação

DELETE /transacoes/:id

## Como executar o projeto

Clone o repositório:


git clone https://github.com/GetulioMjunior/api-financas-node


Entre na pasta do projeto:


cd api-financas-node


Instale as dependências:


npm install


Execute o servidor:


node server.js


Servidor rodando em:


http://localhost:3000