import { ShoppingCart, Heart, Star } from 'lucide-react';
import { Link } from 'react-router-dom';

const ProductCard = ({ product }) => {
  // Adapter aux noms de ton model
  const { 
    _id, 
    name, 
    price, 
    image, 
    category, 
    countInStock, // ← Ton model utilise countInStock
    brand 
  } = product;

  return (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-lg transition group">
      
      <Link to={`/product/${_id}`} className="block relative overflow-hidden">
        <img
          src={image || 'https://via.placeholder.com/400x300?text=No+Image'}
          alt={name}
          className="w-full h-64 object-cover group-hover:scale-110 transition duration-300"
        />
        
        {/* Badge stock */}
        {countInStock < 10 && countInStock > 0 && (
          <span className="absolute top-2 right-2 bg-orange-500 text-white text-xs px-2 py-1 rounded">
            Only {countInStock} left
          </span>
        )}
        {countInStock === 0 && (
          <span className="absolute top-2 right-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            Out of stock
          </span>
        )}
      </Link>

      <div className="p-4">
        
        {/* Catégorie et Brand */}
        <div className="flex items-center justify-between mb-1">
          <p className="text-xs text-gray-500">{category}</p>
          {brand && (
            <p className="text-xs text-gray-400 font-semibold">{brand}</p>
          )}
        </div>

        {/* Nom */}
        <Link to={`/product/${_id}`}>
          <h3 className="font-semibold text-gray-800 mb-3 hover:text-blue-600 transition line-clamp-2">
            {name}
          </h3>
        </Link>

        {/* Prix et actions */}
        <div className="flex items-center justify-between">
          <span className="text-2xl font-bold text-blue-600">
            ${price.toFixed(2)}
          </span>

          <div className="flex items-center gap-2">
            <button className="p-2 rounded-full hover:bg-gray-100 transition">
              <Heart size={18} className="text-gray-600" />
            </button>
            <button 
              disabled={countInStock === 0}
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