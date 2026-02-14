const mongoose = require('mongoose');

const ProductSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, required: true },
  price: { type: Number, required: true, default: 0 }, 
  category: { type: String, required: true },
  countInStock: { type: Number, required: true, default: 0 },
  brand: { type: String },
    image: { type: String }, 
  createdAt: { type: Date, default: Date.now }
})

const Product = mongoose.model('Product', ProductSchema);
module.exports = Product;