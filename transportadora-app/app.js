// app.js
const express = require('express');
const cors = require('cors');

const clientesRoutes = require('./routes/clientes');
const ctesRoutes = require('./routes/ctes');
const entregasRoutes = require('./routes/entregas');
const funcionariosRoutes = require('./routes/funcionarios');
const veiculosRoutes = require('./routes/veiculos');

const app = express();
const PORT = 3001;

app.use(cors());
app.use(express.json());

// Registra todas as rotas
app.use('/api', clientesRoutes);
app.use('/api', ctesRoutes);
app.use('/api', entregasRoutes);
app.use('/api', funcionariosRoutes);
app.use('/api', veiculosRoutes);

app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});