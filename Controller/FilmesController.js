const FilmesModel = require('../models/FilmesModel');

exports.getFilmes = async (req, res ) => {
    try{
        const Filmes = await FilmesModel.findAll();
        res.json(Filmes);
    } catch (err) {
        console.error('Erro ao achar Filmes', err)
         res.status(500).json({ error: 'Erro interno ao buscar Filmes'});
    }
};

exports.createFilmes = async (req, res) => {
    const { NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma } = req.body;

    if(!NomeO || !NomeB || !AnoL || !DataCinema || !descricao || !Duracao || !Classificacao || !Pais || !idioma ){
        return res.status(400).json({ error: 'Os campos NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais e idioma  são obrigatorios'});
    }

    try{
        const newFilmes = await FilmesModel.create(NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma);
        res.status(201).json(newFilmes);
    }catch (err) {
        console.error('Erro ao criar o Filme:', err);
        res.status(500).json({error: 'Erro Para Criar a Filmes'});
    }
};

exports.updateFilmes = async (req, res) => {
    const id= req.params.id;
    const { NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma } = req.body;

   if(!NomeO || !NomeB || !AnoL || !DataCinema || !descricao || !Duracao || !Classificacao || !Pais || !idioma ){
      return res.status(400).json({error: 'Todos os campos foram atualizados'});
   }

   try{
    const updateFilmes = await FilmesModel.update(NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma, id)
    if(!updateFilmes) {
      return res.status(404).json({error: 'Filmes Não encontrado'})
    }
         res.json(updateFilmes);
   }catch (err){
    console.error('Erro Ao Atualizar O Filme', err);
    res.status(500).json({error: 'Erro interno Ao Atualizar o Filme'});
   }
};


exports.deleteFilmes = async (req, res) => {
    const {id} = req.params;

    try{
        const deleteFilmes = await FilmesModel.delete(id);

        if(!deleteFilmes){
            return res.status(404).json({ error: 'Filme não encontrado paraser excluída'});
        }
        res.json({Message: 'Filme Removido com Sucesso'});
    } catch (err){
        console.error('Erro ao declarar usuário', err);
        res.status(500).json({error: 'Erro interno ao deletar Filmes'})
    }
};