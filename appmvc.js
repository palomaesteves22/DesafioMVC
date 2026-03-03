const express = require('express');
const app = express();
const PORT = 3000;

// Middleware para JSON
app.use(express.json());

// Importar as rotas
const musicaRoutes = require('./src/routes/musicaRoutes');

// Registrar rotas
app.use('/musicas', musicaRoutes);

app.listen(PORT, () => {
    console.log(`Servidor rodando em http://localhost:${PORT}`);
});