const { livrosModel } = require("../models/LivrosModels");


const livrosController = {

  mostrarLivros: async (req, res) => {
    try {
      const livros = await livrosModel.mostrarLivros();

      res.status(200).json(livros);

    } catch (error) {
      console.error('Erro ao listar livros', error);
      res.status(500).json({ erro: 'Erro ao buscar livros.' });
    }
  },

  criarLivros: async (req, res) => {
    try {
      const { titulo, anoPublicacao, nomeAutor, quantExemplares } = req.body;


      // (Nota: O seu model de livro parece se chamar 'inserirLivro')
      await livrosModel.inserirLivros(titulo, anoPublicacao, nomeAutor, quantExemplares );

      res.status(201).json({ message: "Livro cadastrado com sucesso" });

    } catch (error) {
      console.error('Erro ao cadastrar livro', error);
      res.status(500).json({ erro: 'Erro ao cadastrar livros.' });
    }
  }
}


module.exports = {
  livrosController
};