const express = require('express');
const router = express.Router();
const MusicaController = require('../controllers/musicaController');

router.get('/', MusicaController.listarTodos);
router.get('/:id', MusicaController.buscarPorId);
router.get('/nome/:nome', MusicaController.buscarPorNome);
router.post('/', MusicaController.criar);
router.put('/:id', MusicaController.atualizar);
router.delete('/:id', MusicaController.deletar);

module.exports = router;