import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft } from 'lucide-react';
import * as cartService from '../services/cartService';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const [cart, setCart] = useState([]);
  
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setCart(cartService.getCart());
  }, []);

  const handleUpdateQuantity = (productId, newQuantity) => {
    cartService.updateQuantity(productId, newQuantity);
    setCart(cartService.getCart());
  };

  const handleRemove = (productId) => {
    cartService.removeFromCart(productId);
    setCart(cartService.getCart());
  };

  const handleClearCart = () => {
    if (window.confirm('Vider tout le panier ?')) {
      cartService.clearCart();
      setCart([]);
    }
  };

  const handleCheckout = () => {
    // ✅ Correction : isAuthenticated est un booléen — pas un appel de fonction
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    // TODO: navigate('/checkout')
    alert('Redirection vers le paiement (à implémenter)');
  };

  const total    = cartService.getCartTotal();
  const shipping = total >= 50 ? 0 : 5;

  // ✅ Correction : totalItems = somme des quantités (pas cart.length)
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  // Panier vide
  if (cart.length === 0) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center p-8">
        <ShoppingBag size={80} className="text-gray-300" />
        <h2 className="text-2xl font-bold text-gray-700">Votre panier est vide</h2>
        <p className="text-gray-500">Ajoutez des produits pour commencer vos achats</p>
        <Link
          to="/"
          className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
        >
          <ArrowLeft size={20} />
          Continuer vos achats
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      {/* En-tête */}
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          {/* ✅ Correction : affiche le total d'articles, pas le nb de produits distincts */}
          Mon Panier <span className="text-gray-400 text-xl">({totalItems})</span>
        </h1>
        <button
          onClick={handleClearCart}
          className="text-sm text-red-500 hover:text-red-700 transition"
        >
          Vider le panier
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Liste des articles */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item._id} className="bg-white rounded-xl shadow-sm p-4 flex gap-4 items-center">

              {/* Image */}
              <img
                src={item.image || 'https://via.placeholder.com/100'}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/100?text=?'; }}
              />

              {/* Infos */}
              <div className="flex-1 min-w-0">
                <Link
                  to={`/product/${item._id}`}
                  className="font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-1"
                >
                  {item.name}
                </Link>
                <p className="text-gray-500 text-sm mt-1">{item.price.toFixed(2)} € / unité</p>

                {/* Avertissement stock max atteint */}
                {item.quantity >= item.countInStock && (
                  <p className="text-xs text-orange-500 mt-0.5">
                    Stock maximum atteint ({item.countInStock})
                  </p>
                )}
              </div>

              {/* Quantité */}
              <div className="flex items-center gap-2 border rounded-lg px-2 py-1">
                <button
                  onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)}
                  className="p-1 hover:text-blue-600 transition"
                  disabled={item.quantity <= 1}
                >
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button
                  onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)}
                  disabled={item.quantity >= item.countInStock}
                  className="p-1 hover:text-blue-600 transition disabled:opacity-30"
                >
                  <Plus size={16} />
                </button>
              </div>

              {/* Prix total item */}
              <div className="text-right min-w-[80px]">
                <p className="font-bold text-blue-600">
                  {(item.price * item.quantity).toFixed(2)} €
                </p>
              </div>

              {/* Supprimer */}
              <button
                onClick={() => handleRemove(item._id)}
                className="text-gray-400 hover:text-red-500 transition p-1"
              >
                <Trash2 size={18} />
              </button>
            </div>
          ))}

          {/* Lien continuer shopping */}
          <Link
            to="/"
            className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition mt-2"
          >
            <ArrowLeft size={18} />
            Continuer vos achats
          </Link>
        </div>

        {/* Résumé commande */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Résumé</h2>

            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span>{total.toFixed(2)} €</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Livraison</span>
                <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                  {shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} €`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-orange-500">
                  Plus que {(50 - total).toFixed(2)} € pour la livraison gratuite !
                </p>
              )}
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-blue-600">{(total + shipping).toFixed(2)} €</span>
              </div>
            </div>

            <button
              onClick={handleCheckout}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition mb-3"
            >
              {/* ✅ Correction : isAuthenticated est un booléen */}
              {isAuthenticated ? 'Passer la commande' : 'Se connecter pour commander'}
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};

export default Cart;