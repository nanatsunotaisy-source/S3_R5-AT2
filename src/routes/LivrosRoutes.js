const express = require("express");
const router = express.Router();
const { livrosController } = require("../controllers/LivrosControllers");

router.get("/livros", livrosController.mostrarLivros);

router.post("/livros", livrosController.criarLivros);

module.exports = {livrosRoutes: router};