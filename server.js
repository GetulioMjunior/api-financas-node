const express = require("express");

const app = express();

const transacoesRoutes = require("./src/routes/transacoesRoutes");

app.use(express.json());

app.use("/transacoes", transacoesRoutes);

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});