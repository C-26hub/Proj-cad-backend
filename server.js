const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => res.json({ message: 'API do Cadastramento de Projetos funcionando.' }));

app.use('/api/projects', require('./routes/projectRoutes'));

mongoose.connect(process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/cad_proj')
  .then(() =>
    app.listen(process.env.PORT || 3000, () =>
      console.log(`Servidor rodando na porta ${process.env.PORT || 3000}`)
    )
  )
  .catch(err => {
    console.error('Falha ao conectar ao MongoDB:', err.message);
  });