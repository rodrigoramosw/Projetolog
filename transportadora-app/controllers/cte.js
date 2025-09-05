const db = require('../db');

// Criar novo CTE
const criarCTE = (req, res) => {
    const { numero_cte, id_cliente, id_funcionario, id_veiculo, data_emissao, valor_frete, status_entrega } = req.body;

    const query = `
        INSERT INTO ctes (numero_cte, id_cliente, id_funcionario, id_veiculo, data_emissao, valor_frete, status_entrega)
        VALUES (?, ?, ?, ?, ?, ?, ?)
    `;

    db.query(query, [numero_cte, id_cliente, id_funcionario, id_veiculo, data_emissao, valor_frete, status_entrega], (err, result) => {
        if (err) {
            console.error('Erro ao inserir CTE:', err);
            return res.status(500).json({ erro: 'Erro ao inserir CTE' });
        }
        res.status(201).json({ mensagem: 'CTE criado com sucesso', id: result.insertId });
    });
};

// Listar todos os CTEs
const listarCTEs = (req, res) => {
    const query = 'SELECT * FROM ctes';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Erro ao buscar CTEs:', err);
            return res.status(500).json({ erro: 'Erro ao buscar CTEs' });
        }
        res.status(200).json(results);
    });
};

// Buscar CTE por ID
const buscarCTEPorId = (req, res) => {
    const { id } = req.params;

    const query = 'SELECT * FROM ctes WHERE id_cte = ?';

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('Erro ao buscar CTE:', err);
            return res.status(500).json({ erro: 'Erro ao buscar CTE' });
        }

        if (results.length === 0) {
            return res.status(404).json({ mensagem: 'CTE não encontrado' });
        }

        res.status(200).json(results[0]);
    });
};

// Atualizar CTE
const atualizarCTE = (req, res) => {
    const { id } = req.params;
    const { numero_cte, id_cliente, id_funcionario, id_veiculo, data_emissao, valor_frete, status_entrega } = req.body;

    const query = `
        UPDATE ctes
        SET numero_cte = ?, id_cliente = ?, id_funcionario = ?, id_veiculo = ?, data_emissao = ?, valor_frete = ?, status_entrega = ?
        WHERE id_cte = ?
    `;

    db.query(query, [numero_cte, id_cliente, id_funcionario, id_veiculo, data_emissao, valor_frete, status_entrega, id], (err, result) => {
        if (err) {
            console.error('Erro ao atualizar CTE:', err);
            return res.status(500).json({ erro: 'Erro ao atualizar CTE' });
        }
        res.status(200).json({ mensagem: 'CTE atualizado com sucesso' });
    });
};

// Excluir CTE
const excluirCTE = (req, res) => {
    const { id } = req.params;

    const query = 'DELETE FROM ctes WHERE id_cte = ?';

    db.query(query, [id], (err, result) => {
        if (err) {
            console.error('Erro ao excluir CTE:', err);
            return res.status(500).json({ erro: 'Erro ao excluir CTE' });
        }
        res.status(200).json({ mensagem: 'CTE excluído com sucesso' });
    });
};

module.exports = {
    criarCTE,
    listarCTEs,
    buscarCTEPorId,
    atualizarCTE,
    excluirCTE
};
