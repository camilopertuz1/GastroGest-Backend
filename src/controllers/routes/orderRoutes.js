const express = require('express');
const router = express.Router();
const orderController = require('../controllers/orderController');

/**
 * @route POST /api/orders
 * @description Ruta para crear un nuevo pedido
 */
router.post('/', orderController.createOrder);

module.exports = router;