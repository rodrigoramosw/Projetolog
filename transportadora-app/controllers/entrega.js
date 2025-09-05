const db = require('../db');

// Criar nova entrega
const criarEntrega = (req, res) => {
  const { id_cte, origem, destino, data_prevista, data_entrega, status_mercadoria, observacoes } = req.body;

  const query = `
    INSERT INTO entregas (id_cte, origem, destino, data_prevista, data_entrega, status_mercadoria, observacoes)
    VALUES (?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(query, [id_cte, origem, destino, data_prevista, data_entrega, status_mercadoria, observacoes], (err, result) => {
    if (err) {
      console.error('Erro ao criar entrega:', err);
      return res.status(500).json({ erro: 'Erro ao criar entrega' });
    }

    res.status(201).json({ mensagem: 'Entrega criada com sucesso', id: result.insertId });
  });
};

// Listar entregas
const listarEntregas = (req, res) => {
  db.query('SELECT * FROM entregas', (err, results) => {
    if (err) {
      console.error('Erro ao listar entregas:', err);
      return res.status(500).json({ erro: 'Erro ao listar entregas' });
    }

    res.status(200).json(results);
  });
};

module.exports = { criarEntrega, listarEntregas };
