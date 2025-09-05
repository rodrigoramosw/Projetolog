const express = require('express');
const router = express.Router();
const clientesController = require('../controllers/clientes');

// Definindo as rotas
router.get('/', clientesController.listarClientes);
router.post('/', clientesController.criarCliente);
router.get('/:id', clientesController.buscarClientePorId);
router.put('/:id', clientesController.atualizarCliente);
router.delete('/:id', clientesController.excluirCliente); 

module.exports = router;
