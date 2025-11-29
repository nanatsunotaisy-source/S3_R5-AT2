const {promises} = require("dns");
const {sql, getConnection} = require("../config/db");

const livrosModel = {

    /**
     * Busca todos os livros no banco de dados.
     * 
     * @async
     * @function buscarTodos
     * @returns {Promise<Array>} Retorna uma  lista com todos os livros.
     * @throws Mostra no console e propaga o erro caso a busca falha.
     */

    mostrarLivros: async () => {
        try {
            const pool = await getConnection();

            const querySQL = 'SELECT * FROM Livros';

            const result = await pool.request()
                .query(querySQL);

            return result.recordset;

        } catch (error) {
            console.error("Erro ao buscar livros", error);
            throw error; // Reverberar o erro para a função que o chamar.
        }
    },

/**
     * Busca apenas um livros no banco de dados.
     * 
     * @async
     * @function buscarUm
     * @param {string} idLivros - Id do livros em UUID no banco de dados.
     * @returns {Promise<Array>} - Retorna uma lista com um livros caso encontre no banco de dados.
     * @throws Mostra no console e propaga o erro caso a busca falhe.
     */

    buscarUm: async (idLivro) => {

        try {
            const pool = await getConnection();

            const querySQL = `
            SELECT * FROM Livros
            WHERE idLivro = @idLivro
            `;

            const result = await pool.request()
            .input('idLivro', sql.UniqueIdentifier, idLivro)
            .query(querySQL);

            return result.recordset;

        } catch (error) {
            console.error("Erro ao buscar o livros", error);
            throw error;
        }
    },

    /**
     * Insere um novo livros no banco de dados
     * 
     * @async
     * @function inserirLivros
     * @param {string} tituloLivros - titulo do livro a ser cadastrado 
     * @param {number} anoLivros - ano de publicação do livros
     * @returns {Promise<void>} - Não retorna nada, apenas executa a inserção
     * @throws Mostra no console e propaga o erro caso a inserção falhe
     */
    inserirLivros: async (titulo, anoPublicacao, nomeAutor, quantExemplares) => {
        try {
            
            const pool = await getConnection();

            const querySQL = `
            INSERT INTO Livros (titulo, anoPublicacao, nomeAutor, quantExemplares)
            VALUES (@titulo, @anoPublicacao, @nomeAutor, @quantExemplares)
            `
            
            await pool.request()
            .input("titulo", sql.VarChar(100), titulo)
            .input("anoPublicacao", sql.Int, anoPublicacao)
            .input("nomeAutor", sql.VarChar(150), nomeAutor)
            .input("quantExemplares", sql.Int, quantExemplares)
            .query(querySQL);
                        
        } catch (error) {
            console.error("Erro ao inserir livros", error);
            throw error;
        }
    }
}

module.exports = {livrosModel}