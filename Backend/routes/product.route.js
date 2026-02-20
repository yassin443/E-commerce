const express = require('express');
const productController = require('../controllers/product.controller');
const authMiddleware = require('../middleware/authmiddleware');
const adminMiddleware = require('../middleware/adminmiddleware');
const router = express.Router();

// ✅ Routes spécifiques AVANT les routes dynamiques /:id

// Routes publiques
router.route('/')
    .get(productController.getAllProducts);

// Routes admin spécifiques (AVANT /:id sinon Express confond /admin avec /:id)
router.route('/admin')
    .post(authMiddleware, adminMiddleware, productController.createProduct);

router.route('/admin/:id')
    .put(authMiddleware, adminMiddleware, productController.updateProduct)
    .delete(authMiddleware, adminMiddleware, productController.deleteProduct);

// Route dynamique EN DERNIER
router.route('/:id')
    .get(productController.getProductById);

module.exports = router;