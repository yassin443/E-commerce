const Order = require('../models/order.model');
const Product = require('../models/product.model');


exports.createOrder = async (req, res) => {
  try {
    const { orderItems, shippingAddress, totalPrice } = req.body;

   
    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'Panier vide' });
    }

  
    for (let item of orderItems) {
      const product = await Product.findById(item.product);
      
     
      if (!product) {
        return res.status(404).json({ 
          message: `Produit non trouvé avec l'ID: ${item.product}` 
        });
      }

     
      if (product.stock < item.quantity) {
        return res.status(400).json({ 
          message: `Stock insuffisant pour "${product.name}". Disponible: ${product.stock}, Demandé: ${item.quantity}` 
        });
      }
    }

 
    const order = await Order.create({
      user: req.user._id,
      orderItems,
      shippingAddress,
      totalPrice
    });

   
    for (let item of orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: -item.quantity } 
      });
    }

    res.status(201).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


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


exports.getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('user', 'name email')
      .populate('orderItems.product', 'name price image');

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

  
    if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    res.status(200).json(order);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};


exports.cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

   
    if (order.user.toString() !== req.user._id.toString()) {
      return res.status(403).json({ message: 'Accès refusé' });
    }

    
    if (order.status !== 'en_attente') {
      return res.status(400).json({ message: 'Impossible d\'annuler cette commande' });
    }

   
    for (let item of order.orderItems) {
      await Product.findByIdAndUpdate(item.product, {
        $inc: { stock: item.quantity } 
      });
    }

    order.status = 'annulee';
    await order.save();

    res.status(200).json({ message: 'Commande annulée', order });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};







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


exports.updateOrderStatus = async (req, res) => {
  try {
    const { status } = req.body;


    const validStatuses = ['en_attente', 'confirmee', 'expediee', 'livree', 'annulee'];
    if (!validStatuses.includes(status)) {
      return res.status(400).json({ message: 'Statut invalide' });
    }

    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

 
    if (status === 'annulee' && order.status !== 'annulee') {
      for (let item of order.orderItems) {
        await Product.findByIdAndUpdate(item.product, {
          $inc: { stock: item.quantity }
        });
      }
    }

  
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


exports.deleteOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Commande non trouvée' });
    }

 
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