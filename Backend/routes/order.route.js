const express = require('express');
const orderController = require('../controllers/order.controller');
const authMiddleware = require('../middleware/authmiddleware');
const adminMiddleware = require('../middleware/adminmiddleware'); 
const router = express.Router();

// ============================================
// ROUTES SPÉCIFIQUES EN PREMIER
// ============================================

// Routes USER (spécifiques)
router.route('/')
    .post(authMiddleware, orderController.createOrder);

router.route('/myorders')
    .get(authMiddleware, orderController.getMyOrders);

// Routes ADMIN (spécifiques)
router.route('/admin')
    .get(authMiddleware, adminMiddleware, orderController.getAllOrders);

router.route('/admin/:id')
    .put(authMiddleware, adminMiddleware, orderController.updateOrderStatus)
    .delete(authMiddleware, adminMiddleware, orderController.deleteOrder);

// ============================================
// ROUTES DYNAMIQUES EN DERNIER
// ============================================

router.route('/:id')
    .get(authMiddleware, orderController.getOrderById)
    .delete(authMiddleware, orderController.cancelOrder);

module.exports = router;