const CART_KEY = 'shopping_cart';

export const getCart = () => {
  try {
    const cart = localStorage.getItem(CART_KEY);
    return cart ? JSON.parse(cart) : [];
  } catch (error) {
    console.error('Erreur lors de la récupération du panier:', error);
    return [];
  }
};

// BUG CORRIGÉ : on plafonne la quantité à countInStock lors de l'incrément
export const addToCart = (product, quantity = 1) => {
  try {
    const cart = getCart();
    const existingItem = cart.find(item => item._id === product._id);

    if (existingItem) {
      // ✅ Correction : Math.min évite de dépasser le stock disponible
      existingItem.quantity = Math.min(
        existingItem.quantity + quantity,
        product.countInStock
      );
    } else {
      cart.push({
        _id:          product._id,
        name:         product.name,
        price:        product.price,
        image:        product.image,
        countInStock: product.countInStock,
        quantity:     Math.min(quantity, product.countInStock),
      });
    }

    localStorage.setItem(CART_KEY, JSON.stringify(cart));
    return cart;
  } catch (error) {
    console.error("Erreur lors de l'ajout au panier:", error);
    throw error;
  }
};

export const removeFromCart = (productId) => {
  try {
    const cart = getCart();
    const newCart = cart.filter(item => item._id !== productId);
    localStorage.setItem(CART_KEY, JSON.stringify(newCart));
    return newCart;
  } catch (error) {
    console.error('Erreur lors de la suppression:', error);
    throw error;
  }
};

// BUG CORRIGÉ : on plafonne aussi ici à countInStock
export const updateQuantity = (productId, quantity) => {
  try {
    const cart = getCart();
    const item = cart.find(item => item._id === productId);

    if (item) {
      if (quantity <= 0) {
        return removeFromCart(productId);
      }
      // ✅ Correction : on ne dépasse pas le stock disponible
      item.quantity = Math.min(quantity, item.countInStock);
      localStorage.setItem(CART_KEY, JSON.stringify(cart));
    }

    return cart;
  } catch (error) {
    console.error('Erreur lors de la mise à jour:', error);
    throw error;
  }
};

export const clearCart = () => {
  try {
    localStorage.removeItem(CART_KEY);
    return [];
  } catch (error) {
    console.error('Erreur lors du vidage du panier:', error);
    throw error;
  }
};

export const getCartCount = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.quantity, 0);
};

export const getCartTotal = () => {
  const cart = getCart();
  return cart.reduce((total, item) => total + item.price * item.quantity, 0);
};

export default {
  getCart,
  addToCart,
  removeFromCart,
  updateQuantity,
  clearCart,
  getCartCount,
  getCartTotal,
};