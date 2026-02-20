import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Search as SearchIcon, X, Loader } from 'lucide-react';
import ProductCard from '../components/ProductCard';
import productService from '../services/productService';

const Search = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const [query, setQuery]       = useState(searchParams.get('q') || '');
  const [products, setProducts] = useState([]);
  const [results, setResults]   = useState([]);
  const [loading, setLoading]   = useState(true);
  const [searched, setSearched] = useState(false);

  // Charge tous les produits une seule fois
  useEffect(() => {
    const fetchAll = async () => {
      try {
        const data = await productService.getAllProducts();
        setProducts(data);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    fetchAll();
  }, []);

  // Lance la recherche si ?q= est dans l'URL
  useEffect(() => {
    const q = searchParams.get('q');
    if (q && products.length > 0) {
      setQuery(q);
      doSearch(q, products);
    }
  }, [searchParams, products]);

  const doSearch = (q, list) => {
    const term = q.toLowerCase().trim();
    if (!term) { setResults([]); setSearched(false); return; }
    const found = list.filter(p =>
      p.name.toLowerCase().includes(term) ||
      p.description?.toLowerCase().includes(term) ||
      p.category?.toLowerCase().includes(term) ||
      p.brand?.toLowerCase().includes(term)
    );
    setResults(found);
    setSearched(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!query.trim()) return;
    setSearchParams({ q: query.trim() });
    doSearch(query, products);
  };

  const handleClear = () => {
    setQuery('');
    setResults([]);
    setSearched(false);
    setSearchParams({});
  };

  return (
    <div className="min-h-screen bg-gray-50">

      {/* ── Barre de recherche ── */}
      <div className="bg-sky-900 py-12 px-6">
        <div className="max-w-2xl mx-auto">
          <h1 className="text-3xl font-bold text-white text-center mb-6">
            Rechercher un produit
          </h1>
          <form onSubmit={handleSubmit} className="flex gap-2">
            <div className="relative flex-1">
              <SearchIcon className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Nom, categorie, marque..."
                autoFocus
                className="w-full pl-12 pr-10 py-3.5 rounded-xl bg-white text-gray-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              {query && (
                <button
                  type="button"
                  onClick={handleClear}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X size={18} />
                </button>
              )}
            </div>
            <button
              type="submit"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3.5 rounded-xl font-semibold transition"
            >
              Rechercher
            </button>
          </form>
        </div>
      </div>

      {/* ── Resultats ── */}
      <div className="max-w-7xl mx-auto px-6 py-10">

        {loading ? (
          <div className="flex justify-center items-center h-48">
            <Loader className="animate-spin text-blue-600" size={40} />
          </div>

        ) : !searched ? (
          <div className="text-center py-20 text-gray-400">
            <SearchIcon size={60} className="mx-auto mb-4 opacity-30" />
            <p className="text-lg">Entrez un mot-cle pour rechercher des produits</p>
          </div>

        ) : results.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg mb-2">
              Aucun resultat pour <span className="font-semibold text-gray-800">"{searchParams.get('q')}"</span>
            </p>
            <p className="text-gray-400 text-sm">Essayez un autre mot-cle</p>
            <button
              onClick={handleClear}
              className="mt-4 text-blue-600 hover:underline text-sm"
            >
              Effacer la recherche
            </button>
          </div>

        ) : (
          <>
            <p className="text-sm text-gray-500 mb-6">
              <span className="font-semibold text-gray-800">{results.length}</span> resultat{results.length > 1 ? 's' : ''} pour{' '}
              <span className="font-semibold text-gray-800">"{searchParams.get('q')}"</span>
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {results.map(product => (
                <ProductCard key={product._id} product={product} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Search;