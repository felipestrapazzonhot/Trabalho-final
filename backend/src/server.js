const express = require('express');
const db = require('./config/database')
const bcrypt = require('bcrypt');
const session = require('express-session');
require('dotenv').config();
const app = express();
const port = 3000;
const path = require('node:path');
const https = require('node:https');
const fs = require('node:fs');

app.use(express.json()); // middleware que transforma json para dados na req.body

app.use(session({
  secret: process.env.SESSION_SECRET,
  resave: false,
  saveUninitialized: false,
  cookie: {
    httpOnly: true,
    sameSite: 'lax',
    secure: true
  }
}));

app.use(express.static(
  path.join(__dirname, '../../frontend')
));










//GETS - BUSCA NO BANCO E RETORNE JSON
app.get('/api/usuarios', (req, res) => {
  try {
    const usuarios = db.prepare('SELECT id, nome FROM usuarios').all();
    return res.json(usuarios);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: 'Erro ao listar usuários' });
  }
});

app.get('/api/usuarios/:id', (req, res) => {
  try {
    const usuario = db.prepare('SELECT id, nome FROM usuarios WHERE id = ?')
      .get(req.params.id);

    if (!usuario) {
      return res.status(404).json({ mensagem: 'Usuário não encontrado' });
    }

    return res.json(usuario);
  } catch (erro) {
    console.error(erro);
    return res.status(500).json({ mensagem: 'Erro ao buscar usuário' });
  }
});

app.get('/api/empresas', (req, res) => {

  try {
    const empresas = db.prepare("SELECT * FROM empresas").all();
    res.json(empresas);
  } catch (erro) {

    res.status(500).json({ erro: erro.message })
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







//LOGIN VIA POST VINDO DO LOGIN.JS
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, senha } = req.body;

    if (!email || !senha) {
      return res.status(400).json({
        mensagem: 'Preencha todos os campos'
      });
    }

    const usuario = db.prepare(`
            SELECT * FROM usuarios WHERE email = ?
        `).get(email);


    if (!usuario) {
      return res.status(401).json({
        mensagem: 'Email ou senha inválidos'
      });
    }

    //COMPARADOR DE SENHA BCRYPT, SENHA E SENHA HASH
    const senhaValida = await bcrypt.compare(senha, usuario.senha_hash);

    if (!senhaValida) {
      return res.status(401).json({
        mensagem: 'Email ou senha inválidos'
      });
    }

    req.session.usuarioId = usuario.id;

    //SUCESS
    return res.status(200).json({
      mensagem: 'Login realizado com sucesso',
      id: usuario.id
    });



  } catch (error) {
    console.error(error);
    return res.status(500).json({
      mensagem: 'Erro ao realizar login'
    });
  }
});



app.get('/api/auth/me', (req, res) => {
  const usuarioId = req.session.usuarioId;

  if (!usuarioId) {
    return res.status(401).json({
      mensagem: 'Você não está logado'
    });
  }

  res.status(200).json({
    mensagem: 'Você está logado, e com o ID: ' + usuarioId,
  })
});

app.post('/api/auth/logout', (req, res) => {

  req.session.destroy((erro) => {
    if (erro) {
      return res.status(500).json({ mensagem: 'Erro ao sair' });
    }

    res.clearCookie('connect.sid');
    return res.status(204).end();
  });
})






app.post('/api/empresas', (req, res) => {

  const usuarioId = req.session.usuarioId;

  if (!usuarioId) {
    return res.status(401).json({ mensagem: 'Faça login para cadastrar uma empresa' });
  }

  try {

    const { nome, descricao, categorias, servicos, telefone, email, website } = req.body;

    if (
      !nome ||
      !descricao ||
      !categorias ||
      !servicos ||
      servicos.length === 0 ||
      !telefone ||
      !email ||
      !website
    ) {
      return res.status(400).json({
        mensagem: 'Preencha todos os campos obrigatórios'
      });
    }

    const resultado = db.prepare(`
            INSERT INTO empresas (usuario_id, nome, descricao, categoria, servicos, telefone, email, website) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
        `).run(usuarioId, nome, descricao, categorias, JSON.stringify(servicos), telefone, email, website);

    res.status(201).json({
      mensagem: 'Empresa cadastrada com sucesso',
      id: resultado.lastInsertRowid
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensagem: 'Erro ao cadastrar usuário'
    });

  }
})












app.put('/api/empresas/:id', (req, res) => {

  const usuarioId = req.session.usuarioId;

  if (!usuarioId) {
    return res.status(401).json({ mensagem: 'Faça login para editar uma empresa' });
  }

  try {

    const resultado = db.prepare(`SELECT usuario_id FROM empresas WHERE id = ?`).get(req.params.id);

    if (!resultado) {
      return res.status(404).json({ mensagem: 'Empresa não encontrada/não existe' });
    }

    if (resultado.usuario_id !== usuarioId) {
      return res.status(403).json({ mensagem: 'Você só pode editar suas próprias empresas' });
    }

    const { nome, descricao, categorias, servicos, telefone, email, website } = req.body;

    if (
      !nome ||
      !descricao ||
      !categorias ||
      !servicos ||
      servicos.length === 0 ||
      !telefone ||
      !email ||
      !website
    ) {
      return res.status(400).json({
        mensagem: 'Falta algum campo obrigatório'
      });
    }

    const resultado_update = db.prepare(`
            UPDATE empresas SET nome = ?, descricao = ?, categoria = ?, servicos = ?, telefone = ?, email = ?, website = ? WHERE id = ? AND usuario_id = ?
        `).run(nome, descricao, categorias, JSON.stringify(servicos), telefone, email, website, req.params.id, usuarioId);

    res.status(200).json({
      mensagem: 'Empresa atualizada com sucesso',
      id: Number(req.params.id)
    });



  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensagem: 'Erro ao atualizar empresa'
    });
  }


})



app.delete('/api/empresas/:id', (req, res) => {

  const usuarioId = req.session.usuarioId;

  if (!usuarioId) {
    return res.status(401).json({ mensagem: 'Faça login para excluir uma empresa' });
  }

  try {

    const resultado = db.prepare(`SELECT usuario_id FROM empresas WHERE id = ?`).get(req.params.id);

    if (!resultado) {
      return res.status(404).json({ mensagem: 'Empresa não encontrada/não existe' });
    }

    if (resultado.usuario_id !== usuarioId) {
      return res.status(403).json({ mensagem: 'Você só pode excluir suas próprias empresas' });
    }

    const resultado_delete = db.prepare(`
            DELETE FROM empresas WHERE id = ? AND usuario_id = ?
        `).run(req.params.id, usuarioId);

    return res.status(204).end();



  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensagem: 'Erro ao atualizar empresa'
    });
  }


})








const opcoesHttps = {
  key: fs.readFileSync(path.join(__dirname, '../../certs/localhost-key.pem')),
  cert: fs.readFileSync(path.join(__dirname, '../../certs/localhost.pem'))
};

https.createServer(opcoesHttps, app).listen(port, 'localhost', () => {
  console.log(`Servidor em https://localhost:${port}`);
});