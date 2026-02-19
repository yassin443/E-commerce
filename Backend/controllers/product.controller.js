const Product = require('../models/product.model');

exports.getAllProducts = async (req, res) => {
    try {
        const products = await Product.find();
        res.status(200).json(products);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json(product);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.createProduct = async (req, res) => {
    try {
        const {
            name,
            price,
            description,
            category,
            countInStock,
            brand,  // ✅ ajouté
            image   // ✅ ajouté
        } = req.body;

        const product = await Product.create({
            name,
            price,
            description,
            category,
            countInStock,
            brand,  // ✅ ajouté
            image   // ✅ ajouté
            // ✅ supprimé : createdBy n'existe pas dans le model
        });

        res.status(201).json({
            message: "Product created successfully",
            product
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.updateProduct = async (req, res) => {
    try {
        const {
            name,
            price,
            description,
            image,
            category,
            countInStock,
            brand  // ✅ ajouté aussi dans update
        } = req.body;

        const product = await Product.findByIdAndUpdate(
            req.params.id,
            {
                name,
                price,
                description,
                image,
                category,
                countInStock,
                brand  // ✅ ajouté
            },
            { new: true }
        );

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            message: "Product updated successfully",
            product
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

exports.deleteProduct = async (req, res) => {
    try {
        const product = await Product.findByIdAndDelete(req.params.id);

        if (!product) {
            return res.status(404).json({ message: "Product not found" });
        }

        res.status(200).json({
            message: "Product deleted successfully",
            product
        });
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

const productController = {
    getAllProducts: exports.getAllProducts,
    getProductById: exports.getProductById,
    createProduct: exports.createProduct,
    updateProduct: exports.updateProduct,
    deleteProduct: exports.deleteProduct
};

module.exports = productController;