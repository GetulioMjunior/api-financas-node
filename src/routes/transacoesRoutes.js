const express = require("express");
const router = express.Router();

const transacoesController = require("../controllers/transacoesController");

router.get("/", transacoesController.listar);
router.post("/", transacoesController.criar);
router.put("/:id", transacoesController.atualizar);
router.delete("/:id", transacoesController.deletar);

module.exports = router;