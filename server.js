const express = require('express');
const app = express();

// O Render define a porta automaticamente pela variável de ambiente PORT
const PORT = process.env.PORT || 3000;

// Configura o EJS como view engine
app.set('view engine', 'ejs');

// Rota principal (/)
app.get('/', (req, res) => {
  res.render('index', { titulo: 'Página Inicial' });
});

// Rota /sobre
app.get('/sobre', (req, res) => {
  res.render('sobre', { titulo: 'Sobre Nós' });
});

// Rota /contato
app.get('/contato', (req, res) => {
  res.render('contato', { titulo: 'Contato' });
});

// Inicia o servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
