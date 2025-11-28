const express = require ("express");
const app = express();
const {livrosRoute} = require ("./src/routes/LivrosRoutes");
const {clientesRoute} = require ("./src/routes/ClientesRoutes");
const {emprestimosRoute} = require ("./src/routes/EmprestimosRoutes");

const PORT = 8081;

app.use(express.json());
app.use('/', livrosRoutes);
app.use('/', clientesRoute);
app.use('/', emprestimosRoute);

app.listen(PORT, ()=>{
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});