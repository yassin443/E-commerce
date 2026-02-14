import { Link } from 'react-router-dom';
import { useEffect, useState } from 'react';
import { productService } from '../../services/productService';
import { Package, ShoppingCart, Users, TrendingUp, Loader } from 'lucide-react';

const Dashboard = () => {
  const [stats, setStats] = useState({
    totalProducts: 0,
    inStock: 0,
    outOfStock: 0,
    lowStock: 0
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const products = await productService.getAllProducts();
      
      setStats({
        totalProducts: products.length,
        inStock: products.filter(p => p.countInStock > 10).length,
        outOfStock: products.filter(p => p.countInStock === 0).length,
        lowStock: products.filter(p => p.countInStock > 0 && p.countInStock <= 10).length
      });
    } catch (error) {
      console.error('Erreur chargement stats:', error);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">
        
        <h1 className="text-3xl font-bold text-gray-800 mb-2">
          Tableau de bord Admin
        </h1>
        <p className="text-gray-600 mb-8">Bienvenue sur votre dashboard</p>

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          
          <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-blue-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Total Produits</p>
                <p className="text-3xl font-bold text-gray-800">{stats.totalProducts}</p>
              </div>
              <Package className="text-blue-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-green-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">En Stock</p>
                <p className="text-3xl font-bold text-gray-800">{stats.inStock}</p>
              </div>
              <TrendingUp className="text-green-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-orange-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Stock Faible</p>
                <p className="text-3xl font-bold text-gray-800">{stats.lowStock}</p>
              </div>
              <Package className="text-orange-500" size={40} />
            </div>
          </div>

          <div className="bg-white rounded-xl p-6 shadow-md border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-gray-600 mb-1">Rupture Stock</p>
                <p className="text-3xl font-bold text-gray-800">{stats.outOfStock}</p>
              </div>
              <Package className="text-red-500" size={40} />
            </div>
          </div>
        </div>

        {/* Navigation Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          
          <Link
            to="/admin/products"
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-blue-500"
          >
            <Package className="text-blue-500 mb-4" size={32} />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Gérer les Produits
            </h3>
            <p className="text-gray-500 text-sm">
              Ajouter, modifier ou supprimer des produits
            </p>
          </Link>

          <Link
            to="/admin/orders"
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-green-500"
          >
            <ShoppingCart className="text-green-500 mb-4" size={32} />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Gérer les Commandes
            </h3>
            <p className="text-gray-500 text-sm">
              Voir et mettre à jour les commandes clients
            </p>
          </Link>

          <Link
            to="/admin/users"
            className="bg-white p-6 rounded-xl shadow-md hover:shadow-xl transition duration-300 transform hover:-translate-y-1 border-t-4 border-purple-500"
          >
            <Users className="text-purple-500 mb-4" size={32} />
            <h3 className="text-xl font-semibold text-gray-700 mb-2">
              Gérer les Utilisateurs
            </h3>
            <p className="text-gray-500 text-sm">
              Gérer les comptes utilisateurs et rôles
            </p>
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
