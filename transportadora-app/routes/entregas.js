// routes/entregas.js
const express = require('express');
const router = express.Router();
const db = require('../database'); // conexão com MySQL

// ✅ GET: Listar todas as entregas
router.get('/entregas', async (req, res) => {
  try {
    const [rows] = await db.execute(
      'SELECT * FROM entregas ORDER BY id_entrega DESC'
    );

    res.json(rows);
  } catch (error) {
    console.error('Erro ao listar entregas:', error);
    res.status(500).json({ error: 'Erro ao carregar entregas' });
  }
});

// ✅ POST: Cadastrar nova entrega
router.post('/entregas', async (req, res) => {
  const {
    id_cte,
    numero_ctes,
    cliente,
    id_veiculo,
    data_emissao,
    valor_frete,
    status_entrega
  } = req.body;

  // Validação básica
  if (!id_cte || !numero_ctes || !cliente || !id_veiculo || !data_emissao || !valor_frete || !status_entrega) {
    return res.status(400).json({ error: 'Todos os campos são obrigatórios' });
  }

  try {
    const sql = `
      INSERT INTO entregas 
      (id_cte, numero_ctes, cliente, id_veiculo, data_emissao, valor_frete, status_entrega)
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    const [result] = await db.execute(sql, [
      id_cte,
      numero_ctes,
      cliente,
      id_veiculo,
      data_emissao,
      valor_frete,
      status_entrega
    ]);

    res.status(201).json({
      message: 'Entrega cadastrada com sucesso!',
      id: result.insertId
    });
  } catch (error) {
    console.error('Erro ao cadastrar entrega:', error);
    res.status(500).json({ error: 'Erro ao salvar no banco' });
  }
});

module.exports = router;