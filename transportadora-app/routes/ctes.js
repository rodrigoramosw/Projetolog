const express = require('express');
const router = express.Router();

const db = require('../database'); 

router.get('/buscar', async (req, res) => {
  try {
    const { numero, dataInicio, dataFim, status } = req.query;

   
    let sql = 'SELECT * FROM ctes WHERE 1=1 ';
    const params = [];

    if (numero) {
      sql += 'AND numero_cte = ? ';
      params.push(numero);
    }

    if (dataInicio) {
      sql += 'AND data_emissao >= ? ';
      params.push(dataInicio);
    }

    if (dataFim) {
      sql += 'AND data_emissao <= ? ';
      params.push(dataFim);
    }

    if (status) {
      sql += 'AND status_entrega = ? ';
      params.push(status);
    }

    
    const [rows] = await db.execute(sql, params);

    if (rows.length === 0) {
      return res.status(404).json({ message: 'Nenhum CTE encontrado com esses filtros' });
    }

    
    res.json(rows);

  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Erro ao buscar CTEs' });
  }
});

module.exports = router;
