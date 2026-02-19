import { ShoppingCart, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import * as cartService from '../services/cartService';

const ProductCard = ({ product }) => {
  const {
    _id,
    name,
    description,
    price,
    image,
    category,
    countInStock,
    brand
  } = product;

  const handleAddToCart = (e) => {
    e.preventDefault(); 
    if (countInStock === 0) return;
    cartService.addToCart(product, 1);
  };

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition group flex flex-col">

      {/* Image + badges */}
      <Link to={`/product/${_id}`} className="block relative overflow-hidden">
        <img
          src={image || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={name}
          className="w-full h-56 object-cover group-hover:scale-110 transition duration-300"
          onError={(e) => { e.target.src = 'https://via.placeholder.com/400x300?text=No+Image'; }}
        />

        {countInStock > 0 && countInStock < 10 && (
          <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
            Plus que {countInStock}
          </span>
        )}
        {countInStock === 0 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            Rupture de stock
          </span>
        )}
      </Link>

      <div className="p-4 flex flex-col flex-1">

        {/* Categorie + Marque */}
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs text-blue-500 font-medium">{category}</p>
          {brand && <p className="text-xs text-gray-400 font-semibold">{brand}</p>}
        </div>

        {/* Nom */}
        <Link to={`/product/${_id}`}>
          <h3 className="font-semibold text-gray-800 hover:text-blue-600 transition line-clamp-1 mb-1">
            {name}
          </h3>
        </Link>

        {/* ✅ Description */}
        <p className="text-xs text-gray-500 line-clamp-2 mb-3 flex-1">
          {description}
        </p>

        {/* Prix + actions */}
        <div className="flex items-center justify-between mt-auto">
          <span className="text-xl font-bold text-blue-600">
            {Number(price).toFixed(2)} EUR
          </span>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-gray-100 transition">
              <Heart size={18} className="text-gray-400" />
            </button>
            <button
              onClick={handleAddToCart}
              disabled={countInStock === 0}
              title={countInStock === 0 ? 'Rupture de stock' : 'Ajouter au panier'}
              className={`p-2 rounded-full transition ${
                countInStock === 0
                  ? 'bg-gray-200 cursor-not-allowed'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              <ShoppingCart size={18} className="text-white" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;