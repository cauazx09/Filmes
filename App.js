const express =require('express');
const app = express();
const FilmesRoutes = require('./Routes/FilmesRoutes');

app.use(express.json());

app.use('/Filmes', FilmesRoutes);

app.listen(4000, () => {
    console.log('Servidor rodando em http://localhost:4000/Filmes');
})