/**
 * @module OrderController
 * @description Lógica de negocio para pedidos
 */

/**
 * Crea un pedido y lo registra en el sistema
 * @param {Object} req - Petición con mesa e items
 * @param {Object} res - Respuesta de confirmación
 */
exports.createOrder = (req, res) => {
    // Aquí iría la conexión a la base de datos
    res.status(201).json({ 
        status: "success", 
        message: "Pedido enviado a cocina correctamente" 
    });
};