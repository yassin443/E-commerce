
const getCartKey = () => {
  const user = localStorage.getItem('user');
  const userId = user ? JSON.parse(user)._id : 'guest';
  return `shopping_cart_${userId}`;
};

export const getCart = () => {
  try {
    const cart = localStorage.getItem(getCartKey());
    return cart ? JSON.parse(cart) : [];
  } catch {
    return [];
  }
};

export const addToCart = (product, quantity = 1) => {
  try {
    const cart = getCart();
    const existing = cart.find(item => item._id === product._id);
    if (existing) {
      existing.quantity = Math.min(existing.quantity + quantity, product.countInStock);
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
    localStorage.setItem(getCartKey(), JSON.stringify(cart));
    return cart;
  } catch (error) {
    throw error;
  }
};

export const removeFromCart = (productId) => {
  const cart = getCart().filter(item => item._id !== productId);
  localStorage.setItem(getCartKey(), JSON.stringify(cart));
  return cart;
};

export const updateQuantity = (productId, quantity) => {
  const cart = getCart();
  const item = cart.find(item => item._id === productId);
  if (item) {
    if (quantity <= 0) return removeFromCart(productId);
    item.quantity = Math.min(quantity, item.countInStock);
    localStorage.setItem(getCartKey(), JSON.stringify(cart));
  }
  return cart;
};

export const clearCart = () => {
  localStorage.removeItem(getCartKey());
  return [];
};

export const getCartCount = () => {
  return getCart().reduce((total, item) => total + item.quantity, 0);
};

export const getCartTotal = () => {
  return getCart().reduce((total, item) => total + item.price * item.quantity, 0);
};

export default { getCart, addToCart, removeFromCart, updateQuantity, clearCart, getCartCount, getCartTotal };