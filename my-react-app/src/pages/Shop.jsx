import { useState, useEffect } from 'react';
import { Search, X, Loader } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import productService from '../services/productService';

const Shop = () => {
  const [products, setProducts]     = useState([]);
  const [filtered, setFiltered]     = useState([]);
  const [loading, setLoading]       = useState(true);
  const [search, setSearch]         = useState('');
  const [category, setCategory]     = useState('');
  const [sort, setSort]             = useState('');

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const data = await productService.getAllProducts();
        setProducts(data);
        setFiltered(data);
      } catch (error) {
        console.error('Erreur chargement produits:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchProducts();
  }, []);

  // Categories uniques
  const categories = [...new Set(products.map(p => p.category).filter(Boolean))];

  // Filtrage + tri
  useEffect(() => {
    let result = products;

    if (search.trim()) {
      const q = search.toLowerCase();
      result = result.filter(p =>
        p.name.toLowerCase().includes(q) ||
        p.description?.toLowerCase().includes(q) ||
        p.brand?.toLowerCase().includes(q)
      );
    }

    if (category) {
      result = result.filter(p => p.category === category);
    }

    if (sort === 'price_asc')  result = [...result].sort((a, b) => a.price - b.price);
    if (sort === 'price_desc') result = [...result].sort((a, b) => b.price - a.price);
    if (sort === 'newest')     result = [...result].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

    setFiltered(result);
  }, [search, category, sort, products]);

  const clearFilters = () => {
    setSearch('');
    setCategory('');
    setSort('');
  };

  const hasFilters = search || category || sort;

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Hero ── */}
      <div className="bg-sky-900 text-white py-12 px-6 text-center">
        <h1 className="text-4xl font-bold mb-2">Notre Boutique</h1>
        <p className="text-sky-300">Decouvrez tous nos produits</p>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-8">

        {/* ── Filtres ── */}
        <div className="flex flex-col sm:flex-row gap-3 mb-8">
          {/* Recherche */}
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
            <input
              type="text"
              placeholder="Rechercher un produit..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-10 py-2.5 border border-gray-200 rounded-lg bg-white focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
            {search && (
              <button onClick={() => setSearch('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600">
                <X size={16} />
              </button>
            )}
          </div>

          {/* Categorie */}
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 bg-white text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Toutes les categories</option>
            {categories.map(cat => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>

          {/* Tri */}
          <select
            value={sort}
            onChange={(e) => setSort(e.target.value)}
            className="border border-gray-200 rounded-lg px-4 py-2.5 bg-white text-sm focus:ring-2 focus:ring-blue-500"
          >
            <option value="">Trier par</option>
            <option value="newest">Plus recent</option>
            <option value="price_asc">Prix croissant</option>
            <option value="price_desc">Prix decroissant</option>
          </select>

          {/* Reset */}
          {hasFilters && (
            <button
              onClick={clearFilters}
              className="px-4 py-2.5 text-sm text-red-500 border border-red-200 rounded-lg hover:bg-red-50 transition"
            >
              Reinitialiser
            </button>
          )}
        </div>

        {/* ── Resultat ── */}
        <p className="text-sm text-gray-500 mb-6">
          {filtered.length} produit{filtered.length !== 1 ? 's' : ''} trouve{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* ── Contenu ── */}
        {loading ? (
          <div className="flex justify-center items-center h-64">
            <Loader className="animate-spin text-blue-600" size={40} />
          </div>
        ) : filtered.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-400 text-lg mb-2">Aucun produit trouve</p>
            {hasFilters && (
              <button onClick={clearFilters} className="text-blue-600 hover:underline text-sm">
                Effacer les filtres
              </button>
            )}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {filtered.map(product => (
              <ProductCard key={product._id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default Shop;