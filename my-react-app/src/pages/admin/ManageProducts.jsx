import { useState, useEffect } from 'react';
import { Loader, Plus, Edit, Trash2, Package, Search, X } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import * as productService from '../../services/productService';

const EMPTY_PRODUCT = {
  name: '',
  description: '',
  price: '',
  category: '',
  countInStock: '',
  brand: '',
  image: ''
};

const ManageProducts = () => {
  const { user } = useAuth();
  const [products, setProducts] = useState([]);
  const [filtered, setFiltered] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [editMode, setEditMode] = useState(false);
  const [search, setSearch] = useState('');
  const [currentProduct, setCurrentProduct] = useState(EMPTY_PRODUCT);

  useEffect(() => { fetchProducts(); }, []);

  // Filtrage local par recherche
  useEffect(() => {
    const q = search.toLowerCase();
    setFiltered(
      q
        ? products.filter(p =>
            p.name.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            (p.brand && p.brand.toLowerCase().includes(q))
          )
        : products
    );
  }, [search, products]);

  const fetchProducts = async () => {
    setLoading(true);
    try {
      const data = await productService.getAllProducts();
      setProducts(data);
    } catch (error) {
      alert('Erreur lors du chargement des produits');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setCurrentProduct({ ...currentProduct, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      if (editMode) {
        await productService.updateProduct(currentProduct._id, currentProduct, user?.token);
        alert('Produit mis à jour !');
      } else {
        await productService.createProduct(currentProduct, user?.token);
        alert('Produit créé !');
      }
      fetchProducts();
      resetForm();
    } catch (error) {
      alert(error.message || 'Erreur lors de l\'opération');
    } finally {
      setSubmitting(false);
    }
  };

  const handleEdit = (product) => {
    setCurrentProduct({
      _id: product._id,
      name: product.name || '',
      description: product.description || '',
      price: product.price || '',
      category: product.category || '',
      countInStock: product.countInStock || '',
      brand: product.brand || '',
      image: product.image || ''
    });
    setEditMode(true);
    setShowModal(true);
  };

  const handleDelete = async (id, name) => {
    if (!window.confirm(`Supprimer "${name}" ?`)) return;
    try {
      await productService.deleteProduct(id, user?.token);
      alert('Produit supprimé !');
      fetchProducts();
    } catch (error) {
      alert(error.message || 'Erreur lors de la suppression');
    }
  };

  const resetForm = () => {
    setCurrentProduct(EMPTY_PRODUCT);
    setEditMode(false);
    setShowModal(false);
  };

  // Stock badge
  const stockBadge = (count) => {
    if (count === 0) return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-red-100 text-red-800">Rupture</span>;
    if (count <= 10) return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-yellow-100 text-yellow-800">{count} restants</span>;
    return <span className="px-2 py-1 text-xs font-semibold rounded-full bg-green-100 text-green-800">{count} en stock</span>;
  };

  if (loading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <Loader className="animate-spin text-blue-600" size={40} />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-7xl mx-auto">

        {/* En-tête */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">Gestion des Produits</h1>
            <p className="text-gray-500 mt-1">{products.length} produits au total</p>
          </div>
          <button
            onClick={() => setShowModal(true)}
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold transition shadow-lg"
          >
            <Plus size={20} />
            Ajouter un Produit
          </button>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-blue-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Total</p>
              <p className="text-3xl font-bold text-gray-800">{products.length}</p>
            </div>
            <Package className="text-blue-500" size={36} />
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-green-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">En stock</p>
              <p className="text-3xl font-bold text-gray-800">
                {products.filter(p => p.countInStock > 0).length}
              </p>
            </div>
            <Package className="text-green-500" size={36} />
          </div>
          <div className="bg-white rounded-xl p-5 shadow-sm border-l-4 border-red-500 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500">Rupture de stock</p>
              <p className="text-3xl font-bold text-gray-800">
                {products.filter(p => p.countInStock === 0).length}
              </p>
            </div>
            <Package className="text-red-500" size={36} />
          </div>
        </div>

        {/* Barre de recherche */}
        <div className="relative mb-4">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Rechercher par nom, catégorie, marque..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white"
          />
          {search && (
            <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
              <X size={18} />
            </button>
          )}
        </div>

        {/* Tableau */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-100">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Image</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Produit</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Marque</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Catégorie</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Prix</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Stock</th>
                  <th className="px-6 py-3 text-left text-xs font-semibold text-gray-500 uppercase tracking-wider">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan="7" className="px-6 py-12 text-center text-gray-400">
                      <Package className="mx-auto mb-3 text-gray-300" size={48} />
                      <p className="text-lg font-medium">Aucun produit trouvé</p>
                      {search && <p className="text-sm mt-1">Essayez une autre recherche</p>}
                    </td>
                  </tr>
                ) : (
                  filtered.map((product) => (
                    <tr key={product._id} className="hover:bg-gray-50 transition">
                      <td className="px-6 py-4">
                        <img
                          src={product.image || 'https://via.placeholder.com/56?text=?'}
                          alt={product.name}
                          className="h-14 w-14 rounded-lg object-cover border border-gray-100"
                          onError={(e) => { e.target.src = 'https://via.placeholder.com/56?text=?'; }}
                        />
                      </td>
                      <td className="px-6 py-4 max-w-[200px]">
                        <p className="text-sm font-semibold text-gray-900 truncate">{product.name}</p>
                        <p className="text-xs text-gray-400 line-clamp-1 mt-1">{product.description}</p>
                      </td>
                      <td className="px-6 py-4 text-sm text-gray-600">{product.brand || '—'}</td>
                      <td className="px-6 py-4">
                        <span className="px-2 py-1 text-xs font-semibold rounded-full bg-blue-50 text-blue-700">
                          {product.category}
                        </span>
                      </td>
                      <td className="px-6 py-4 text-sm font-bold text-gray-900">
                        ${Number(product.price).toFixed(2)}
                      </td>
                      <td className="px-6 py-4">
                        {stockBadge(product.countInStock)}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleEdit(product)}
                            className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg transition"
                            title="Modifier"
                          >
                            <Edit size={18} />
                          </button>
                          <button
                            onClick={() => handleDelete(product._id, product.name)}
                            className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition"
                            title="Supprimer"
                          >
                            <Trash2 size={18} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Modal Ajouter / Modifier */}
        {showModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
            <div className="bg-white rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto shadow-2xl">
              
              {/* Header modal */}
              <div className="flex items-center justify-between p-6 border-b">
                <h2 className="text-xl font-bold text-gray-800">
                  {editMode ? '✏️ Modifier le produit' : '➕ Ajouter un produit'}
                </h2>
                <button onClick={resetForm} className="text-gray-400 hover:text-gray-600 transition">
                  <X size={24} />
                </button>
              </div>

              {/* Formulaire */}
              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                
                {/* Nom + Marque */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Nom <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="name"
                      type="text"
                      value={currentProduct.name}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="Nom du produit"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">Marque</label>
                    <input
                      name="brand"
                      type="text"
                      value={currentProduct.brand}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="ex: Apple, Nike..."
                    />
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Description <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="description"
                    value={currentProduct.description}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows="3"
                    placeholder="Description du produit..."
                    required
                  />
                </div>

                {/* Prix + Stock + Catégorie */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Prix ($) <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="price"
                      type="number"
                      value={currentProduct.price}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="0"
                      step="0.01"
                      placeholder="0.00"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Stock <span className="text-red-500">*</span>
                    </label>
                    <input
                      name="countInStock"
                      type="number"
                      value={currentProduct.countInStock}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      min="0"
                      placeholder="0"
                      required
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      Catégorie <span className="text-red-500">*</span>
                    </label>
                    <select
                      name="category"
                      value={currentProduct.category}
                      onChange={handleChange}
                      className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      required
                    >
                      <option value="">Choisir...</option>
                      <option value="Electronics">Electronics</option>
                      <option value="Fashion">Fashion</option>
                      <option value="Home">Home</option>
                      <option value="Sports">Sports</option>
                      <option value="Books">Books</option>
                    </select>
                  </div>
                </div>

                {/* Image */}
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">URL Image</label>
                  <input
                    name="image"
                    type="text"
                    value={currentProduct.image}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-gray-200 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="https://example.com/image.jpg"
                  />
                  {currentProduct.image && (
                    <img
                      src={currentProduct.image}
                      alt="Aperçu"
                      className="mt-2 h-24 w-24 object-cover rounded-lg border border-gray-200"
                      onError={(e) => { e.target.style.display = 'none'; }}
                    />
                  )}
                </div>

                {/* Boutons */}
                <div className="flex gap-3 pt-2">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="flex-1 bg-blue-600 hover:bg-blue-700 disabled:bg-blue-300 text-white py-3 rounded-lg font-semibold transition flex items-center justify-center gap-2"
                  >
                    {submitting ? (
                      <><Loader size={18} className="animate-spin" /> En cours...</>
                    ) : (
                      editMode ? 'Mettre à jour' : 'Ajouter le produit'
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="flex-1 bg-gray-100 hover:bg-gray-200 text-gray-700 py-3 rounded-lg font-semibold transition"
                  >
                    Annuler
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

      </div>
    </div>
  );
};

export default ManageProducts;