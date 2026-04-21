/**
 * @file server.js
 * @description API Principal del sistema GastroGest
 * @author Camilo Pertuz
 */

const express = require('express');
const app = express();
app.use(express.json());

// 1. Ruta de prueba (Raíz)
app.get('/', (req, res) => {
    res.send('<h1>Servidor de GastroGest Activo</h1><p>API funcionando correctamente</p>');
});

// 2. API DE PEDIDOS (Esta es la que verás en el navegador)
/**
 * @route GET /api/orders
 * @description Obtiene la lista de pedidos actuales
 */
app.get('/api/orders', (req, res) => {
    const pedidosSimulados = [
        { id: 1, mesa: 4, plato: "Hamburguesa Especial", estado: "En Cocina" },
        { id: 2, mesa: 1, plato: "Pizza Pepperoni", estado: "Listo para entrega" },
        { id: 3, mesa: 5, plato: "Jugo de Mora", estado: "Pendiente" }
    ];
    res.json(pedidosSimulados);
});

// 3. API PARA CREAR PEDIDOS (Lógica de microservicio)
app.post('/api/orders', (req, res) => {
    res.status(201).json({ mensaje: "Pedido creado con éxito" });
});

// Arrancar servidor
app.listen(3000, () => {
    console.log('=========================================');
    console.log(' SERVIDOR FUNCIONANDO EN EL PUERTO 3000 ');

});
