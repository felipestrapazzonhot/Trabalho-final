const express = require('express');
const db = require('./config/database')
const bcrypt = require('bcrypt');
const app = express();
const port = 3000;
const path = require('node:path');

app.use(express.json()); // middleware que transforma json para dados na req.body

app.use(express.json());

app.use(express.static(
    path.join(__dirname, '../../frontend')
));


//GETS - BUSCA NO BANCO E RETORNE JSON
app.get('/', (req, res) => {
  res.send('Ta funfando o server');
});

app.get('/api/usuarios', (req, res) => {
    
    try {
        const usuarios = db.prepare("SELECT * FROM usuarios").all();
        res.json(usuarios);
    } catch (erro) {

        res.status(500).json({erro: erro.message})
    }
});

app.get('/api/usuarios/:id', (req, res) => {
  try {
    const usuario = db.prepare('SELECT * FROM usuarios WHERE id = ?').get(req.params.id);
    
    if (!usuario) {
      return res.status(404).json({ mensagem: 'Não encontrado' });
    }
    
    res.json(usuario);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});

app.get('/api/empresas', (req, res) => {
    
    try {
        const empresas = db.prepare("SELECT * FROM empresas").all();
        res.json(empresas);
    } catch (erro) {

        res.status(500).json({erro: erro.message})
    }
});

app.get('/api/empresas/:id', (req, res) => {
  try {
    const empresa = db.prepare('SELECT * FROM empresas WHERE id = ?').get(req.params.id);
    
    if (!empresa) {
      return res.status(404).json({ mensagem: 'Não encontrado' });
    }
    
    res.json(empresa);
  } catch (erro) {
    res.status(500).json({ erro: erro.message });
  }
});





//POSTS - Insere no banco os dados

app.post('/api/usuarios', async (req, res) => {

    try {

        const { nome, email, senha } = req.body;

        if (!nome || !email || !senha) {
            return res.status(400).json({
                mensagem: 'Preencha todos os campos'
            });
        }

        const saltRounds = 10;

        const senhaHash = await bcrypt.hash(senha, saltRounds);

        const resultado = db.prepare(`
            INSERT INTO usuarios (nome, email, senha_hash)
            VALUES (?, ?, ?)
        `).run(nome, email, senhaHash);

        res.status(201).json({
            mensagem: 'Usuário cadastrado com sucesso',
            id: resultado.lastInsertRowid
        });

    } catch (error) {

        console.error(error);

        res.status(500).json({
            mensagem: 'Erro ao cadastrar usuário'
        });

    }

});






app.listen(port, () => {
  console.log(`Example app listening on port ${port}`);
});