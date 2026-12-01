require('dotenv').config();
const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const transacoesRoutes = require('./routes/transacoes');

const app = express();

app.use(cors());          // libera o acesso do Angular (porta 4200)
app.use(express.json());  // permite ler o corpo JSON de POST/PUT

app.use('/api/transacoes', transacoesRoutes);

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado ao MongoDB');
    app.listen(PORT, () => console.log(`API rodando em http://localhost:${PORT}`));
  })
  .catch((erro) => {
    console.error('Erro ao conectar no MongoDB:', erro.message);
    process.exit(1);
  });