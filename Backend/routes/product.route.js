const express = require('express');
const productController = require('../controllers/product.controller');
const authMiddleware = require('../middleware/authmiddleware');
const adminMiddleware = require('../middleware/adminmiddleware'); 
const router = express.Router();

// Routes publiques
router.route('/')
    .get(productController.getAllProducts);  

router.route('/:id')
    .get(productController.getProductById);


router.route('/')
    .post( productController.createProduct);

router.route('/:id')
    .put(authMiddleware, adminMiddleware, productController.updateProduct)
    .delete(authMiddleware, adminMiddleware, productController.deleteProduct);

module.exports = router;
