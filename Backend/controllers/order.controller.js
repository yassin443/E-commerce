const Order = require('../models/order.model');
const Product = require('../models/product.model');

// Créer une commande (USER)
exports.createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress, totalPrice } = req.body;

    // ❌ Panier vide
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'Panier vide' });
    }

    // ✅ 1️⃣ VÉRIFIER QUE LES PRODUITS EXISTENT + STOCK DISPONIBLE
    for (let item of orderItems) {
      const product = await Product.findById(item.product);
      
      // ❌ Produit n'existe pas
      if (!product) {
        return res.status(404).json({ 
          message: `Produit non trouvé avec l'ID: ${item.product}` 
        });
      }

      // ❌ Stock insuffisant
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Stock insuffisant pour "${product.name}". Disponible: ${product.stock}, Demandé: ${item.quantity}` 
        });
      }
    }

    // ✅ 2️⃣ CRÉER LA COMMANDE
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      totalPrice
    });

    // ✅ 3️⃣ RÉDUIRE LE STOCK DE CHAQUE PRODUIT
    for (let item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity } // Diminuer le stock
      });
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Mes commandes (USER)
exports.getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id })
      .populate('orderItems.product', 'name price image')
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Détails d'une commande (USER)
exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('orderItems.product', 'name price image');

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

    // Vérifier que c'est bien sa commande
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Annuler ma commande (USER)
exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

    // Vérifier que c'est bien sa commande
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    // Peut annuler seulement si en_attente
    if (order.status !== 'en_attente') {
      return res.status(400).json({ message: 'Impossible d\'annuler cette commande' });
    }

    // ✅ REMETTRE LE STOCK QUAND ON ANNULE
    for (let item of order.orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity } // Augmenter le stock
      });
    }

    order.status = 'annulee';
    await order.save();

    res.status(200).json({ message: 'Commande annulée', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// ============== ADMIN ==============

// Toutes les commandes (ADMIN)
exports.getAllOrders = async (req, res) => {
  try {
    const orders = await Order.find()
      .populate('user', 'name email')
      .populate('orderItems.product', 'name price')
      .sort({ createdAt: -1 });

    res.status(200).json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Changer statut commande (ADMIN)
exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;

    // ✅ VALIDATION DU STATUT
    const validStatuses = ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Statut invalide' });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

    // ✅ SI ADMIN ANNULE, REMETTRE LE STOCK
    if (status === 'annulee' && order.status !== 'annulee') {
      for (let item of order.orderItems) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }

    // ✅ SI CONFIRMÉE, MARQUER COMME PAYÉE
    if (status === 'confirmee') {
      order.isPaid = true;
    }

    order.status = status;
    await order.save();

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// Supprimer commande (ADMIN)
exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

    // ✅ REMETTRE LE STOCK SI LA COMMANDE N'EST PAS ANNULÉE
    if (order.status !== 'annulee') {
      for (let item of order.orderItems) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }

    await order.deleteOne();
    res.status(200).json({ message: 'Commande supprimée' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};