const express = require('express');
const productsRouter = require('./routes/products');

const app = express();

app.use(express.json());

// Health check — usado pelas probes do Kubernetes e do Nomad.
app.get('/health', (req, res) => {
  res.json({
    status: 'ok',
    service: 'devops-microservice',
    uptime: process.uptime(),
  });
});

app.use('/api/products', productsRouter);

// Tratamento genérico para rotas não encontradas.
app.use((req, res) => {
  res.status(404).json({ error: 'Not found' });
});

module.exports = app;
