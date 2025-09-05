const express = require('express');
const router = express.Router();

const db = require('../db'); 

router.post('/', (req, res) => {
  const { id_veiculo, placa, modelo, tipo, capacidade_kg, status } = req.body;

  const sql = `
    INSERT INTO veiculos (id_veiculo, placa, modelo, tipo, capacidade_kg, status)
    VALUES (?, ?, ?, ?, ?, ?)
  `;

  db.query(sql, [id_veiculo, placa, modelo, tipo, capacidade_kg, status], (err, result) => {
    if (err) {
      console.error('Erro ao inserir veículo:', err);
      return res.status(500).json({ mensagem: 'Erro ao cadastrar o veículo', erro: err.sqlMessage || err.message });
    }
    res.status(201).json({ mensagem: 'Veículo cadastrado com sucesso!' });
  });
});

module.exports = router;
