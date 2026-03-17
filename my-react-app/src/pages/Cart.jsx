import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Trash2, Plus, Minus, ShoppingBag, ArrowLeft, MapPin, CheckCircle } from 'lucide-react';
import * as cartService from '../services/cartService';
import orderService from '../services/orderService';
import { useAuth } from '../context/AuthContext';

const Cart = () => {
  const [cart, setCart]             = useState([]);
  const [step, setStep]             = useState('cart');
  const [placing, setPlacing]       = useState(false);
  const [orderError, setOrderError] = useState('');

  const [address, setAddress] = useState({
    fullName: '',
    phone:    '',
    address:  '',
    city:     ''
  });

  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    setCart(cartService.getCart());
  }, []);

  const handleUpdateQuantity = (productId, newQty) => {
    cartService.updateQuantity(productId, newQty);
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

  const handlePlaceOrder = async () => {
    if (!isAuthenticated()) { navigate('/login'); return; }
    setPlacing(true);
    setOrderError('');
    try {
      const orderData = {
        orderItems: cart.map(item => ({
          product:  item._id,
          price:    item.price,
          quantity: item.quantity,
        })),
        shippingAddress: address,
        totalPrice: total + shipping,
      };
      await orderService.createOrder(orderData);
      cartService.clearCart();
      setCart([]);
      setStep('success');
    } catch (err) {
      setOrderError(err.response?.data?.message || 'Erreur lors de la commande');
    } finally {
      setPlacing(false);
    }
  };

  const total      = cartService.getCartTotal();
  const shipping   = total >= 50 ? 0 : 5;
  const totalItems = cart.reduce((acc, item) => acc + item.quantity, 0);

  const canSubmit = address.fullName && address.phone && address.address && address.city;

  // ── Succes ─────────────────────────────────────────────────────────────────
  if (step === 'success') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center p-8">
        <CheckCircle size={80} className="text-green-500" />
        <h2 className="text-3xl font-bold text-gray-800">Commande passee !</h2>
        <p className="text-gray-500">Votre commande a ete enregistree avec succes.</p>
        <p className="text-gray-400 text-sm">Paiement a la livraison — notre equipe vous contactera.</p>
        <Link to="/" className="mt-4 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          Continuer vos achats
        </Link>
      </div>
    );
  }

  // ── Panier vide ────────────────────────────────────────────────────────────
  if (cart.length === 0 && step === 'cart') {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-4 text-center p-8">
        <ShoppingBag size={80} className="text-gray-300" />
        <h2 className="text-2xl font-bold text-gray-700">Votre panier est vide</h2>
        <p className="text-gray-500">Ajoutez des produits pour commencer vos achats</p>
        <Link to="/" className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition">
          <ArrowLeft size={20} /> Continuer vos achats
        </Link>
      </div>
    );
  }

  // ── Formulaire adresse ─────────────────────────────────────────────────────
  if (step === 'address') {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <button onClick={() => setStep('cart')} className="flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6 transition">
          <ArrowLeft size={18} /> Retour au panier
        </button>

        <div className="bg-white rounded-2xl shadow-sm p-8">
          <div className="flex items-center gap-3 mb-6">
            <MapPin className="text-blue-600" size={24} />
            <h2 className="text-2xl font-bold text-gray-800">Adresse de livraison</h2>
          </div>

          {orderError && (
            <p className="bg-red-50 text-red-600 border border-red-200 rounded-lg px-4 py-3 mb-4 text-sm">
              {orderError}
            </p>
          )}

          <div className="space-y-4">
            {/* Nom complet */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Nom complet *</label>
              <input
                type="text"
                value={address.fullName}
                onChange={e => setAddress({...address, fullName: e.target.value})}
                placeholder="Sofia Benali"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Telephone */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Telephone *</label>
              <input
                type="tel"
                value={address.phone}
                onChange={e => setAddress({...address, phone: e.target.value})}
                placeholder="0555 123 456"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Adresse */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Rue / Adresse *</label>
              <input
                type="text"
                value={address.address}
                onChange={e => setAddress({...address, address: e.target.value})}
                placeholder="21 Rue Didouche Mourad"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>

            {/* Ville */}
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">Ville *</label>
              <input
                type="text"
                value={address.city}
                onChange={e => setAddress({...address, city: e.target.value})}
                placeholder="Alger"
                className="w-full px-4 py-2.5 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
          </div>

          {/* Resume mini */}
          <div className="mt-6 bg-gray-50 rounded-xl p-4 text-sm">
            <div className="flex justify-between text-gray-600 mb-1">
              <span>Sous-total ({totalItems} article{totalItems > 1 ? 's' : ''})</span>
              <span>{total.toFixed(2)} EUR</span>
            </div>
            <div className="flex justify-between text-gray-600 mb-1">
              <span>Livraison</span>
              <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                {shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} EUR`}
              </span>
            </div>
            <div className="flex justify-between font-bold text-base mt-2 pt-2 border-t">
              <span>Total</span>
              <span className="text-blue-600">{(total + shipping).toFixed(2)} EUR</span>
            </div>
            <p className="text-xs text-gray-400 mt-2 text-center">Paiement a la livraison</p>
          </div>

          <button
            onClick={handlePlaceOrder}
            disabled={placing || !canSubmit}
            className="w-full mt-6 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3.5 rounded-xl font-semibold transition"
          >
            {placing ? 'Commande en cours...' : 'Confirmer la commande'}
          </button>
        </div>
      </div>
    );
  }

  // ── Panier principal ───────────────────────────────────────────────────────
  return (
    <div className="max-w-6xl mx-auto p-6">
      <div className="flex items-center justify-between mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Mon Panier <span className="text-gray-400 text-xl">({totalItems})</span>
        </h1>
        <button onClick={handleClearCart} className="text-sm text-red-500 hover:text-red-700 transition">
          Vider le panier
        </button>
      </div>

      <div className="grid lg:grid-cols-3 gap-8">

        {/* Articles */}
        <div className="lg:col-span-2 space-y-4">
          {cart.map(item => (
            <div key={item._id} className="bg-white rounded-xl shadow-sm p-4 flex gap-4 items-center">
              <img
                src={item.image || 'https://via.placeholder.com/100'}
                alt={item.name}
                className="w-20 h-20 object-cover rounded-lg flex-shrink-0"
                onError={e => { e.target.src = 'https://via.placeholder.com/100?text=?'; }}
              />
              <div className="flex-1 min-w-0">
                <Link to={`/product/${item._id}`} className="font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-1">
                  {item.name}
                </Link>
                <p className="text-gray-500 text-sm mt-1">{item.price.toFixed(2)} EUR / unite</p>
                {item.quantity >= item.countInStock && (
                  <p className="text-xs text-orange-500 mt-0.5">Stock maximum ({item.countInStock})</p>
                )}
              </div>
              <div className="flex items-center gap-2 border rounded-lg px-2 py-1">
                <button onClick={() => handleUpdateQuantity(item._id, item.quantity - 1)} disabled={item.quantity <= 1} className="p-1 hover:text-blue-600 disabled:opacity-30">
                  <Minus size={16} />
                </button>
                <span className="w-8 text-center font-semibold">{item.quantity}</span>
                <button onClick={() => handleUpdateQuantity(item._id, item.quantity + 1)} disabled={item.quantity >= item.countInStock} className="p-1 hover:text-blue-600 disabled:opacity-30">
                  <Plus size={16} />
                </button>
              </div>
              <div className="text-right min-w-[80px]">
                <p className="font-bold text-blue-600">{(item.price * item.quantity).toFixed(2)} EUR</p>
              </div>
              <button onClick={() => handleRemove(item._id)} className="text-gray-400 hover:text-red-500 transition p-1">
                <Trash2 size={18} />
              </button>
            </div>
          ))}
          <Link to="/" className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-700 transition mt-2">
            <ArrowLeft size={18} /> Continuer vos achats
          </Link>
        </div>

        {/* Resume */}
        <div className="lg:col-span-1">
          <div className="bg-white rounded-xl shadow-sm p-6 sticky top-6">
            <h2 className="text-xl font-bold text-gray-800 mb-6">Resume</h2>
            <div className="space-y-3 mb-6">
              <div className="flex justify-between text-gray-600">
                <span>Sous-total</span>
                <span>{total.toFixed(2)} EUR</span>
              </div>
              <div className="flex justify-between text-gray-600">
                <span>Livraison</span>
                <span className={shipping === 0 ? 'text-green-600 font-medium' : ''}>
                  {shipping === 0 ? 'Gratuite' : `${shipping.toFixed(2)} EUR`}
                </span>
              </div>
              {shipping > 0 && (
                <p className="text-xs text-orange-500">Plus que {(50 - total).toFixed(2)} EUR pour la livraison gratuite !</p>
              )}
              <div className="border-t pt-3 flex justify-between font-bold text-lg">
                <span>Total</span>
                <span className="text-blue-600">{(total + shipping).toFixed(2)} EUR</span>
              </div>
              <p className="text-xs text-gray-400 text-center">Paiement a la livraison</p>
            </div>
            <button
              onClick={() => {
                if (!isAuthenticated()) { navigate('/login'); return; }
                setStep('address');
              }}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
            >
              Passer la commande
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;