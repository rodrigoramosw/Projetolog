const db = require('../db');

// Criar novo cliente
const criarCliente = (req, res) => {
    const { nome, documento, endereco, telefone, email } = req.body; // Corrigido: `req.body` (não `req. body` com espaço)

    const query = `
        INSERT INTO clientes (nome, documento, endereco, telefone, email)
        VALUES (?, ?, ?, ?, ?)
    `;

    db.query(query, [nome, documento, endereco, telefone, email], (err, result) => {
        if (err) {
            console.error('Erro ao inserir cliente:', err);
            return res.status(500).json({ erro: 'Erro ao inserir cliente' });
        }

        // Retorna o ID do cliente recém-cadastrado
        res.status(201).json({ mensagem: 'Cliente criado com sucesso', id: result.insertId });
    });
};

// Listar todos os clientes
const listarClientes = (req, res) => {
    const query = 'SELECT * FROM clientes';

    db.query(query, (err, results) => {
        if (err) {
            console.error('Erro ao buscar clientes:', err);
            return res.status(500).json({ erro: 'Erro ao buscar clientes' });
        }

        res.status(200).json(results);
    });
};

// Buscar cliente por ID
const buscarClientePorId = (req, res) => {
    const { id } = req.params;

    const query = 'SELECT * FROM clientes WHERE id_cliente = ?';

    db.query(query, [id], (err, results) => {
        if (err) {
            console.error('Erro ao buscar cliente:', err);
            return res.status(500).json({ erro: 'Erro ao buscar cliente' });
        }

        if (results.length === 0) {
            return res.status(404).json({ mensagem: 'Cliente não encontrado' });
        }

        res.status(200).json(results[0]);
    });
};

// Atualizar cliente
const atualizarCliente = (req, res) => {
    const { id } = req.params;
    const { nome, documento, endereco, telefone, email } = req.body;

    const query = `
        UPDATE clientes
        SET nome = ?, documento = ?, endereco = ?, telefone = ?, email = ?
        WHERE id_cliente = ?
    `;

    db.query(query, [nome, documento, endereco, telefone, email, id], (err, result) => {
        if (err) {
            console.error('Erro ao atualizar cliente:', err);
            return res.status(500).json({ erro: 'Erro ao atualizar cliente' });
        }

        res.status(200).json({ mensagem: 'Cliente atualizado com sucesso' });
    });
};

// Excluir cliente
const excluirCliente = (req, res) => {
    const { id } = req.params;

    const query = 'DELETE FROM clientes WHERE id_cliente = ?';

    db.query(query, [id], (err, result) => {
        if (err) {
            console.error('Erro ao excluir cliente:', err);
            return res.status(500).json({ erro: 'Erro ao excluir cliente' });
        }

        res.status(200).json({ mensagem: 'Cliente excluído com sucesso' });
    });
};

module.exports = {
    criarCliente,
    listarClientes,
    buscarClientePorId,
    atualizarCliente,
    excluirCliente
};
