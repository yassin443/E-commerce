import { ShoppingCart, User, Search, Menu, X, LogIn, UserPlus, LogOut, Shield } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import { useAuth } from "../context/AuthContext";
import * as cartService from "../services/cartService";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchOpen, setSearchOpen]         = useState(false);
  const [searchQuery, setSearchQuery]       = useState('');
  const [cartCount, setCartCount]           = useState(0);
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    const updateCartCount = () => {
      setCartCount(cartService.getCartCount());
    };
    updateCartCount();
    const interval = setInterval(updateCartCount, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleLogout = () => {
    logout();
    setMobileMenuOpen(false);
    navigate('/');
  };

  const handleSearch = (e) => {
    e.preventDefault();
    if (!searchQuery.trim()) return;
    navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    setSearchQuery('');
    setSearchOpen(false);
  };

  return (
    <nav className="w-full bg-white shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">

          {/* Logo */}
          <Link to="/" className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-gray-800 tracking-tight">
              Nex<span className="text-sky-400">cart</span>
            </h2>
          </Link>

          {/* Menu Desktop */}
          <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
            <li><Link to="/"         className="hover:text-blue-600 transition">Home</Link></li>
            <li><Link to="/products" className="hover:text-blue-600 transition">Shop</Link></li>
            <li><Link to="/about"    className="hover:text-blue-600 transition">About</Link></li>
            <li><Link to="/contact"  className="hover:text-blue-600 transition">Contact</Link></li>
          </ul>

          {/* Actions Desktop */}
          <div className="hidden md:flex items-center gap-5 text-gray-700">

            {/* ✅ Recherche inline */}
            {searchOpen ? (
              <form onSubmit={handleSearch} className="flex items-center gap-2">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Rechercher..."
                  autoFocus
                  className="border border-gray-200 rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 w-48"
                />
                <button type="submit" className="text-blue-600 hover:text-blue-700">
                  <Search size={18} />
                </button>
                <button type="button" onClick={() => { setSearchOpen(false); setSearchQuery(''); }} className="text-gray-400 hover:text-gray-600">
                  <X size={18} />
                </button>
              </form>
            ) : (
              <button onClick={() => setSearchOpen(true)}>
                <Search className="cursor-pointer hover:text-blue-600 transition" size={20} />
              </button>
            )}

            {/* SI PAS CONNECTE */}
            {!isAuthenticated() && (
              <>
                <Link to="/login" className="flex items-center gap-2 hover:text-blue-600 transition">
                  <LogIn size={20} />
                  <span className="text-sm font-medium">Login</span>
                </Link>
                <Link
                  to="/register"
                  className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition"
                >
                  <UserPlus size={18} />
                  <span className="text-sm font-medium">Sign up</span>
                </Link>
              </>
            )}

            {/* SI CONNECTE */}
            {isAuthenticated() && (
              <>
                {isAdmin() && (
                  <div className="relative group">
                    <button className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-gray-100 transition">
                      <Shield size={18} className="text-orange-600" />
                      <span className="text-sm font-medium">Admin</span>
                    </button>
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border hidden group-hover:block">
                      <Link to="/admin/dashboard" className="block px-4 py-2 text-sm hover:bg-gray-100 rounded-t-lg">Dashboard</Link>
                      <Link to="/admin/products"  className="block px-4 py-2 text-sm hover:bg-gray-100">Products</Link>
                      <Link to="/admin/orders"    className="block px-4 py-2 text-sm hover:bg-gray-100">Orders</Link>
                      <Link to="/admin/users"     className="block px-4 py-2 text-sm hover:bg-gray-100 rounded-b-lg">Users</Link>
                    </div>
                  </div>
                )}

                <div className="flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100">
                  <User size={18} className="text-blue-600" />
                  <span className="text-sm font-medium">{user?.name}</span>
                </div>

                <button
                  onClick={handleLogout}
                  className="flex items-center gap-2 px-3 py-2 rounded-lg hover:bg-red-50 hover:text-red-600 transition"
                >
                  <LogOut size={18} />
                  <span className="text-sm font-medium">Logout</span>
                </button>
              </>
            )}

            {/* Panier */}
            <Link to="/cart" className="relative">
              <ShoppingCart className="hover:text-blue-600 transition" size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>
          </div>

          {/* Mobile */}
          <div className="flex md:hidden items-center gap-4">
            <Link to="/cart" className="relative">
              <ShoppingCart className="hover:text-blue-600 transition" size={22} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                  {cartCount}
                </span>
              )}
            </Link>
            <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-gray-700">
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <ul className="flex flex-col gap-4">
              <li><Link to="/"         className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>Home</Link></li>
              <li><Link to="/products" className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>Shop</Link></li>
              <li><Link to="/about"    className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>About</Link></li>
              <li><Link to="/contact"  className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>Contact</Link></li>

              <li className="border-t pt-4">
                {/* ✅ Recherche mobile */}
                <form onSubmit={(e) => { handleSearch(e); setMobileMenuOpen(false); }} className="flex gap-2">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Rechercher..."
                    className="flex-1 border border-gray-200 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <button type="submit" className="bg-blue-600 text-white px-3 py-2 rounded-lg">
                    <Search size={16} />
                  </button>
                </form>
              </li>

              <li className="border-t pt-4"></li>

              {!isAuthenticated() && (
                <>
                  <li>
                    <Link to="/login" className="flex items-center gap-2 hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>
                      <LogIn size={18} /> Login
                    </Link>
                  </li>
                  <li>
                    <Link to="/register" className="flex items-center gap-2 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition" onClick={() => setMobileMenuOpen(false)}>
                      <UserPlus size={18} /> Sign up
                    </Link>
                  </li>
                </>
              )}

              {isAuthenticated() && (
                <>
                  <li className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-lg">
                    <User size={18} className="text-blue-600" />
                    <span className="font-medium">{user?.name}</span>
                  </li>

                  {isAdmin() && (
                    <>
                      <li className="border-t pt-4">
                        <div className="flex items-center gap-2 text-orange-600 font-semibold mb-2">
                          <Shield size={18} /> Admin Panel
                        </div>
                      </li>
                      <li className="pl-4"><Link to="/admin/dashboard" className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>Dashboard</Link></li>
                      <li className="pl-4"><Link to="/admin/products"  className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>Products</Link></li>
                      <li className="pl-4"><Link to="/admin/orders"    className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>Orders</Link></li>
                      <li className="pl-4"><Link to="/admin/users"     className="block hover:text-blue-600 transition" onClick={() => setMobileMenuOpen(false)}>Users</Link></li>
                    </>
                  )}

                  <li className="border-t pt-4">
                    <button onClick={handleLogout} className="flex items-center gap-2 text-red-600 hover:text-red-700 transition w-full">
                      <LogOut size={18} /> Logout
                    </button>
                  </li>
                </>
              )}
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;