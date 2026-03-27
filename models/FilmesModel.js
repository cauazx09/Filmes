const pool = require('../db');

exports.findAll = async () => {
    const text ='SELECT id, NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma FROM filmes ORDER BY id';
    const result = await pool.query(text);
    return result.rows;
};

exports.create = async (NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma) => {
    const text=`
    INSERT INTO filmes(NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma)
    VALUES($1, $2, $3, $4, $5, $6, $7, $8, $9)
    RETURNING *`;
    const values = [NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma];
    const result = await pool.query(text, values);
     return result.rows[0]
};

exports.update = async (id, NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma) => {
    const text=`
    UPDATE filmes
    SET NomeO = $1, NomeB = $2 , AnoL= $3, DataCinema = $4, descricao = $5, Duracao = $6, Classificacao = $7, Pais = $8, idioma = $9
    WHERE id = $10
    RETURNING *`;
    const values = [id, NomeO, NomeB, AnoL, DataCinema, descricao, Duracao, Classificacao, Pais, idioma];
    const result = await pool.query(text, values);
    return result.rows[0];
};


exports.delete = async (id) => {
    const text = 'DELETE FROM filmes WHERE id = $1 RETURNING *';
    const values = [id];
    const result = await pool.query(text, values);
    return result.rows[0];
};