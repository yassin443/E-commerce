const mongoose = require('mongoose');

const orderSchema = new mongoose.Schema({
  
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  

  orderItems: [
    {
      product: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Product',
        required: true
      },
      quantity: {
        type: Number,
        required: true,
        min: 1
      },
      price: {
        type: Number,
        required: true
      }
    }
  ],
  
  // Adresse de livraison (simplifié)
  shippingAddress: {
    fullName: { type: String, required: true },
    address: { type: String, required: true },
    city: { type: String, required: true },
    phone: { type: String, required: true }
  },
  
  // Prix total
  totalPrice: {
    type: Number,
    required: true,
    default: 0
  },
  
  // Statut de la commande
  status: {
    type: String,
    enum: ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'],
    default: 'en_attente'
  },
  
  // Payé ou pas
  isPaid: {
    type: Boolean,
    default: false
  }
  
}, {
  timestamps: true // Ajoute createdAt et updatedAt automatiquement
});

module.exports = mongoose.model('Order', orderSchema);