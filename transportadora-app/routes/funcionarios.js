// routes/funcionarios.js
const express = require('express');
const router = express.Router();
const funcionariosController = require('../controllers/funcionarios');

router.get('/', funcionariosController.listarFuncionarios);
router.post('/', funcionariosController.criarFuncionario);
router.get('/:id', funcionariosController.buscarFuncionarioPorId);
router.put('/:id', funcionariosController.atualizarFuncionario);
router.delete('/:id', funcionariosController.excluirFuncionario);

module.exports = router;
