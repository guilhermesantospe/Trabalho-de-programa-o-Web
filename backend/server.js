const express = require('express');
const cors = require('cors');
const app = express();
const SANTOS = 3000;

app.use(cors());
app.use(express.json());

let dados = [];

app.get('/dados', (req, res) => {
  res.json(dados);
});

app.post('/dados', (req, res) => {
  const { nome, preco, descricao } = req.body;

  if (!nome || !preco || !descricao) {
    return res.status(400).json({ erro: 'Campos obrigatórios faltando!' });
  }

  const novo = {
    nome,
    preco,
    descricao,
    autor: 'Cadastrado por Guilherme Santos'
  };

  dados.push(novo);
  res.status(201).json(novo);
});

app.listen(SANTOS, () => {
  console.log(`Servidor Santos rodando em http://localhost:${SANTOS}`);
});
