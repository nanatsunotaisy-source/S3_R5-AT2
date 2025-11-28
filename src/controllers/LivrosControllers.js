const { livrosModel } = require("../models/LivrosModels");


const livrosController = {
  listarProdutos: async (req, res) => {
    try {
      const { idLivros } = req.query;

      if (idLivros) {
        if (idLivros.length !== 36) { // Ajustado para !== e com espaço
          return res.status(400).json({ erro: "id do livros invalido!" });
        }

        const livros = await livrosModelModel.buscarUm(idLivros);
        return res.status(200).json(livros);
      }

      const livros = await livrosModel.buscarTodos();
      res.status(200).json(livros);

    } catch (error) {
      console.error('Erro ao listar livros', error);
      res.status(500).json({ erro: 'Erro ao buscar livros.' });
    }
},

criarLivros: async (req, res) => {
    try {
      const { nomeLivros, precoLivros } = req.body;

      // Validação agrupada e ajustada
      if (!nomeLivros || nomeLivros.trim() === "" || precoLivros === undefined || isNaN(precoLivros)) {
        return res.status(400).json({ erro: "Campos obrigatorios não preenchidos" });
      }

      // (Nota: O seu model de produto parece se chamar 'inserirProduto')
      await livrosModel.inserirLivros(nomeLivros, precoLivros);

      res.status(201).json({ message: "Livro cadastrado com sucesso" });

    } catch (error) {
      console.error('Erro ao cadastrar livro', error);
      res.status(500).json({ erro: 'Erro ao cadastrar livros.' });
    }
  },
  atualizarLivros: async (req, res)=> {

    try {
      const {idLivros} = req.params;
      const {nomeLivro, precoLivro} = req.body;

       if (idLivros.length !== 36) {
          return res.status(404).json({ erro: "id do livro invalido!" });
        }

        const livro = await livrosModel.buscarUm(idLivros);
        
        if (!livro || livro.length !== 1){
          return res.status(404).json({erro: 'livro não encontrado!'});
        }

        const livroAtual = livro[0];

        const nomeAtualizado = nomeLivros ?? livroAtual.nomeLivro;
        const precoAtualizado = precoProduto ?? livroAtual.precoLivro;

        await produtoModel.atualizarProduto(idProduto,nomeAtualizado, precoAtualizado);

        res.status(200).json({message: 'Produto atualizado com sucesso!'});

    } catch (error) {
      console.error('Erro ao atualizar produto', error);
      res.status(500).json({ erro: 'Erro ao atualizar produtos.' });
    }
  },