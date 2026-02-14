import { ShoppingCart, Heart, User, Search, Menu, X } from "lucide-react";
import { Link } from "react-router-dom";
import { useState } from "react";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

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
            <li>
              <Link to="/" className="hover:text-blue-600 transition">
                Home
              </Link>
            </li>
            <li>
              <Link to="/products" className="hover:text-blue-600 transition">
                Shop
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-blue-600 transition">
                About
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:text-blue-600 transition">
                Contact
              </Link>
            </li>
          </ul>

          {/* Actions */}
          <div className="flex items-center gap-5 text-gray-700">
            
            {/* Recherche */}
            <Link to="/search" className="hidden md:block">
              <Search className="cursor-pointer hover:text-blue-600 transition" size={20} />
            </Link>

            {/* Utilisateur */}
            <Link to="/login">
              <User className="cursor-pointer hover:text-blue-600 transition" size={20} />
            </Link>

          

            {/* Panier */}
            <Link to="/cart" className="relative">
              <ShoppingCart className="hover:text-blue-600 transition" size={22} />
              <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full font-semibold">
                2
              </span>
            </Link>

            {/* Bouton menu mobile */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden"
            >
              {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>

        {/* Menu Mobile */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 border-t pt-4">
            <ul className="flex flex-col gap-4">
              <li>
                <Link 
                  to="/" 
                  className="block hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Home
                </Link>
              </li>
              <li>
                <Link 
                  to="/products" 
                  className="block hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Shop
                </Link>
              </li>
              <li>
                <Link 
                  to="/about" 
                  className="block hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  About
                </Link>
              </li>
              <li>
                <Link 
                  to="/contact" 
                  className="block hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  Contact
                </Link>
              </li>
              <li className="pt-2 border-t">
                <Link 
                  to="/search" 
                  className="flex items-center gap-2 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Search size={18} />
                  Search
                </Link>
              </li>
              <li>
                <Link 
                  to="/wishlist" 
                  className="flex items-center gap-2 hover:text-blue-600"
                  onClick={() => setMobileMenuOpen(false)}
                >
                  <Heart size={18} />
                  Wishlist
                </Link>
              </li>
            </ul>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navbar;