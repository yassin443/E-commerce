
const express = require('express');
const router = express.Router();
const Product = require('../models/product.model');
const productController = require('../controllers/product.controller');
const { protect, admin } = require('../middleware/auth.middleware');

// ==================== ROUTES PUBLIQUES ====================

// GET /api/products - Tous les produits avec filtres
router.get('/', async (req, res) => {
  try {
    const { 
      category, 
      brand, 
      minPrice, 
      maxPrice, 
      search, 
      inStock, 
      outOfStock,
      sort,
      page = 1,
      limit = 100
    } = req.query;

    let query = {};

    // Filtres
    if (category && category !== 'all') {
      query.category = category;
    }
    if (brand) {
      query.brand = brand;
    }
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: 'i' } },
        { description: { $regex: search, $options: 'i' } },
        { category: { $regex: search, $options: 'i' } }
      ];
    }
    if (inStock === 'true') {
      query.countInStock = { $gt: 0 };
    }
    if (outOfStock === 'true') {
      query.countInStock = 0;
    }

    // Tri
    let sortOption = {};
    switch (sort) {
      case 'price-asc':
        sortOption.price = 1;
        break;
      case 'price-desc':
        sortOption.price = -1;
        break;
      case 'name':
        sortOption.name = 1;
        break;
      case 'newest':
      default:
        sortOption.createdAt = -1;
    }

    // Pagination
    const skip = (Number(page) - 1) * Number(limit);

    const products = await Product.find(query)
      .sort(sortOption)
      .limit(Number(limit))
      .skip(skip);

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/products/search - Recherche
router.get('/search', async (req, res) => {
  try {
    const { q } = req.query;
    
    if (!q || q.length < 2) {
      return res.status(400).json({ message: 'Query trop courte' });
    }

    const products = await Product.find({
      $or: [
        { name: { $regex: q, $options: 'i' } },
        { description: { $regex: q, $options: 'i' } },
        { category: { $regex: q, $options: 'i' } },
        { brand: { $regex: q, $options: 'i' } }
      ]
    }).limit(10);

    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/products/category/:category - Par catégorie
router.get('/category/:category', async (req, res) => {
  try {
    const products = await Product.find({ category: req.params.category });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/products/brand/:brand - Par marque
router.get('/brand/:brand', async (req, res) => {
  try {
    const products = await Product.find({ brand: req.params.brand });
    res.status(200).json(products);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// GET /api/products/:id - Un produit
router.get('/:id', productController.getProductById);

// ==================== ROUTES PROTÉGÉES (ADMIN) ====================

// POST /api/products - Créer
router.post('/', protect, admin, productController.createProduct);

// PUT /api/products/:id - Mettre à jour
router.put('/:id', protect, admin, productController.updateProduct);

// PATCH /api/products/:id/stock - Mettre à jour le stock
router.patch('/:id/stock', protect, admin, async (req, res) => {
  try {
    const { countInStock } = req.body;
    const product = await Product.findByIdAndUpdate(
      req.params.id,
      { countInStock },
      { new: true }
    );

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ message: "Stock updated", product });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// DELETE /api/products/:id - Supprimer
router.delete('/:id', protect, admin, productController.deleteProduct);

module.exports = router;