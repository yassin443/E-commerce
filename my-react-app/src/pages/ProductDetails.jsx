import { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { ShoppingCart, Heart, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import productService from '../services/productService';   // ✅ default import
import * as cartService from '../services/cartService';    // ✅ named exports

const ProductDetails = () => {
  const { id }       = useParams();
  const navigate     = useNavigate();
  const { isAuthenticated } = useAuth();

  const [product, setProduct]       = useState(null);
  const [loading, setLoading]       = useState(true);
  const [error, setError]           = useState(null);
  const [quantity, setQuantity]     = useState(1);
  const [addingToCart, setAddingToCart] = useState(false);
  const [cartMsg, setCartMsg]       = useState('');

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        const data = await productService.getProductById(id);
        setProduct(data);
      } catch (err) {
        setError(err.response?.data?.message || 'Produit introuvable');
      } finally {
        setLoading(false);
      }
    };
    fetchProduct();
  }, [id]);

  // ✅ Branche sur cartService localStorage (plus de faux setTimeout)
  const handleAddToCart = () => {
    if (!isAuthenticated()) {
      navigate('/login');
      return;
    }
    setAddingToCart(true);
    cartService.addToCart(product, quantity);
    setCartMsg(`${quantity} x "${product.name}" ajoute au panier !`);
    setTimeout(() => {
      setAddingToCart(false);
      setCartMsg('');
    }, 2000);
  };

  // ── Loading ────────────────────────────────────────────────────────────────
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-2 border-blue-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Chargement du produit...</p>
        </div>
      </div>
    );
  }

  // ── Erreur ────────────────────────────────────────────────────────────────
  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Erreur</h2>
          <p className="text-gray-600 mb-4">{error}</p>
          <Link
            to="/"
            className="inline-flex items-center gap-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition"
          >
            <ArrowLeft size={20} />
            Retour a l'accueil
          </Link>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Produit non trouve</p>
      </div>
    );
  }

  const isInStock  = product.countInStock > 0;
  const isLowStock = product.countInStock > 0 && product.countInStock < 10;

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-600 hover:text-blue-600 mb-6 transition"
        >
          <ArrowLeft size={20} />
          Retour aux produits
        </Link>

        {/* ── Notification panier ── */}
        {cartMsg && (
          <div className="mb-4 px-4 py-3 bg-green-50 border border-green-200 rounded-lg text-sm text-green-700 font-medium">
            {cartMsg}
          </div>
        )}

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="grid md:grid-cols-2 gap-8 p-8">

            {/* ── Image ── */}
            <div className="relative">
              <img
                src={product.image || 'https://via.placeholder.com/600x600?text=No+Image'}
                alt={product.name}
                className="w-full h-auto rounded-xl object-cover"
                onError={(e) => { e.target.src = 'https://via.placeholder.com/600x600?text=No+Image'; }}
              />
              <div className="absolute top-4 right-4">
                {!isInStock && (
                  <span className="bg-red-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Rupture de stock
                  </span>
                )}
                {isLowStock && (
                  <span className="bg-orange-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    Plus que {product.countInStock} en stock !
                  </span>
                )}
                {isInStock && !isLowStock && (
                  <span className="bg-green-500 text-white px-4 py-2 rounded-full text-sm font-semibold shadow-lg">
                    En stock
                  </span>
                )}
              </div>
            </div>

            {/* ── Infos ── */}
            <div className="flex flex-col">

              {/* Categorie + Marque */}
              <div className="flex items-center gap-4 mb-3">
                <span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">
                  {product.category}
                </span>
                {product.brand && (
                  <span className="text-gray-500 text-sm font-semibold">{product.brand}</span>
                )}
              </div>

              {/* Nom */}
              <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                {product.name}
              </h1>

              {/* Prix */}
              <div className="mb-6">
                <span className="text-4xl font-bold text-blue-600">
                  {Number(product.price).toFixed(2)} EUR
                </span>
              </div>

              {/* Description */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Description</h3>
                <p className="text-gray-600 leading-relaxed">
                  {product.description || 'Aucune description disponible.'}
                </p>
              </div>

              {/* Quantite */}
              {isInStock && (
                <div className="mb-8">
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Quantite
                  </label>
                  <div className="flex items-center gap-4">
                    <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                      <button
                        onClick={() => setQuantity(Math.max(1, quantity - 1))}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
                      >
                        -
                      </button>
                      <span className="px-6 py-2 font-semibold">{quantity}</span>
                      <button
                        onClick={() => setQuantity(Math.min(product.countInStock, quantity + 1))}
                        className="px-4 py-2 text-gray-600 hover:bg-gray-100 transition"
                      >
                        +
                      </button>
                    </div>
                    <span className="text-sm text-gray-500">
                      {product.countInStock} disponible(s)
                    </span>
                  </div>
                </div>
              )}

              {/* Actions */}
              <div className="flex gap-4 mb-8">
                <button
                  onClick={handleAddToCart}
                  disabled={!isInStock || addingToCart}
                  className={`flex-1 flex items-center justify-center gap-2 px-6 py-4 rounded-xl font-semibold transition ${
                    !isInStock
                      ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                      : addingToCart
                        ? 'bg-green-500 text-white'
                        : 'bg-blue-600 text-white hover:bg-blue-700 shadow-lg hover:shadow-xl'
                  }`}
                >
                  <ShoppingCart size={20} />
                  {addingToCart
                    ? 'Ajoute !'
                    : isInStock
                      ? 'Ajouter au panier'
                      : 'Rupture de stock'}
                </button>

                <button className="px-6 py-4 border-2 border-gray-300 rounded-xl hover:border-red-500 hover:bg-red-50 transition group">
                  <Heart size={20} className="text-gray-600 group-hover:text-red-500 transition" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* ── Details ── */}
        <div className="mt-8 bg-white rounded-2xl shadow-lg p-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Informations produit</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Details</h3>
              <dl className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <dt className="text-gray-600">Categorie :</dt>
                  <dd className="font-medium text-gray-900">{product.category}</dd>
                </div>
                {product.brand && (
                  <div className="flex justify-between">
                    <dt className="text-gray-600">Marque :</dt>
                    <dd className="font-medium text-gray-900">{product.brand}</dd>
                  </div>
                )}
                <div className="flex justify-between">
                  <dt className="text-gray-600">Stock disponible :</dt>
                  <dd className="font-medium text-gray-900">{product.countInStock} unites</dd>
                </div>
                <div className="flex justify-between">
                  <dt className="text-gray-600">ID Produit :</dt>
                  <dd className="font-medium text-gray-900 text-xs">{product._id}</dd>
                </div>
              </dl>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 mb-2">Garantie et Support</h3>
              <ul className="space-y-2 text-sm text-gray-600">
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Garantie constructeur 2 ans</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Support technique 24/7</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-600 mt-1">✓</span>
                  <span>Echange gratuit en cas de defaut</span>
                </li>
              </ul>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default ProductDetails;