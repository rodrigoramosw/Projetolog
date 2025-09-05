const db = require('../db');

exports.listarFuncionarios = (req, res) => {
    db.query('SELECT * FROM funcionarios', (err, results) => {
        if (err) {
            console.error('Erro ao buscar funcionários:', err);
            return res.status(500).json({ error: 'Erro ao buscar funcionários' });
        }
        res.status(200).json(results);
    });
};


exports.criarFuncionario = (req, res) => {
    console.log('Dados recebidos:', req.body);
    const { nome, cargo } = req.body;

    const sql = 'INSERT INTO funcionarios (nome, cargo) VALUES (?, ?)';
    db.query(sql, [nome, cargo], (err, result) => {
        if (err) {
            console.error('Erro ao inserir funcionário:', err);
            return res.status(500).json({ error: 'Erro ao cadastrar funcionário' });
        }

        res.status(201).json({ message: 'Funcionário cadastrado com sucesso!', id: result.insertId });
    });
};


exports.buscarFuncionarioPorId = (req, res) => {
    const { id } = req.params;

    db.query('SELECT * FROM funcionarios WHERE id = ?', [id], (err, results) => {
        if (err) {
            console.error('Erro ao buscar funcionário:', err);
            return res.status(500).json({ error: 'Erro ao buscar funcionário' });
        }

        if (results.length === 0) {
            return res.status(404).json({ message: 'Funcionário não encontrado' });
        }

        res.status(200).json(results[0]);
    });
};


exports.atualizarFuncionario = (req, res) => {
    const { id } = req.params;
    const { nome, cargo } = req.body;

    db.query('UPDATE funcionarios SET nome = ?, cargo = ? WHERE id = ?', [nome, cargo, id], (err, result) => {
        if (err) {
            console.error('Erro ao atualizar funcionário:', err);
            return res.status(500).json({ error: 'Erro ao atualizar funcionário' });
        }

        res.status(200).json({ message: 'Funcionário atualizado com sucesso' });
    });
};


exports.excluirFuncionario = (req, res) => {
    const { id } = req.params;

    db.query('DELETE FROM funcionarios WHERE id = ?', [id], (err, result) => {
        if (err) {
            console.error('Erro ao excluir funcionário:', err);
            return res.status(500).json({ error: 'Erro ao excluir funcionário' });
        }

        res.status(200).json({ message: 'Funcionário excluído com sucesso' });
    });
};


