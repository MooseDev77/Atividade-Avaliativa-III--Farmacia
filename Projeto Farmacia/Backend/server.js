// server.js
const express = require('express');
const cors = require('cors');
const sequelize = require('./config/database');
const Contato = require('./models/contato');

const app = express();
const PORT = process.env.PORT || 3001; // Porta para o back-end

// Middlewares
app.use(cors()); // Habilita o CORS para todas as rotas
app.use(express.json()); // Permite que o Express entenda JSON no body

// Rota POST obrigatória
app.post('/api/contatos', async (req, res) => {
  try {
    // Pega os dados do corpo da requisição (enviados pelo React)
    const { nome, email, telefone, mensagem } = req.body;

    // Validação básica no back-end (nunca confie só no front-end)
    if (!nome || !email || !mensagem) {
      return res.status(400).json({ error: 'Nome, e-mail e mensagem são obrigatórios.' });
    }

    // Salva no banco de dados usando o modelo Sequelize
    const novoContato = await Contato.create({
      nome,
      email,
      telefone,
      mensagem,
    });

    // Retorna sucesso
    res.status(201).json({ message: 'Contato salvo com sucesso!', data: novoContato });

  } catch (error) {
    // Retorna erro
    console.error('Erro ao salvar contato:', error);
    res.status(500).json({ error: 'Erro interno ao processar a requisição.' });
  }
});

// Iniciar o servidor e sincronizar o banco
sequelize.sync() // .sync() cria a tabela se ela não existir
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Servidor back-end rodando na porta ${PORT}`);
    });
  })
  .catch((err) => console.log('Erro ao sincronizar com o banco: ', err));