const express = require('express');
const productController = require('../controllers/product.controller');
const authMiddleware = require('../middleware/authmiddleware');
const adminMiddleware = require('../middleware/adminmiddleware'); 
const router = express.Router();


router.route('/')
    .get(productController.getAllProducts);  

router.route('/:id')
    .get(productController.getProductById);


router.route('/admin')
    .post(authMiddleware,adminMiddleware, productController.createProduct);

router.route('/admin/:id')
    .put(authMiddleware, adminMiddleware, productController.updateProduct)
    .delete(authMiddleware, adminMiddleware, productController.deleteProduct);

module.exports = router;
