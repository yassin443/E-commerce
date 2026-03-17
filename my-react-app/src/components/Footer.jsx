import { Facebook, Twitter, Instagram, Mail } from 'lucide-react';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="bg-sky-900 text-slate-300 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">

        {/* ── Brand ── */}
        <div className="space-y-6">
          <h2 className="text-3xl font-bold text-white tracking-tight">
            Nex<span className="text-sky-400">cart</span>
          </h2>
          <p className="text-sm leading-relaxed max-w-xs">
            Votre boutique en ligne de confiance. Qualite, rapidite et service client au rendez-vous.
          </p>

          {/* Newsletter */}
          <div className="space-y-3">
            <h3 className="font-semibold text-white">Newsletter</h3>
            <div className="flex w-full max-w-sm bg-white rounded-md overflow-hidden p-1 shadow-inner">
              <input
                type="email"
                placeholder="Votre email..."
                className="flex-grow px-3 py-2 text-slate-800 outline-none text-sm bg-white"
              />
              <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded transition-colors text-sm font-medium">
                OK
              </button>
            </div>
          </div>

          {/* Reseaux sociaux */}
          <div className="space-y-3">
            <h3 className="font-semibold text-white">Suivez-nous</h3>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-blue-600 text-white rounded-full hover:scale-110 transition-transform">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-sky-400 text-white rounded-full hover:scale-110 transition-transform">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-pink-500 text-white rounded-full hover:scale-110 transition-transform">
                <Instagram size={18} />
              </a>
              <a href="#" className="p-2 bg-red-500 text-white rounded-full hover:scale-110 transition-transform">
                <Mail size={18} />
              </a>
            </div>
          </div>
        </div>

       
        <div>
          <h3 className="text-white font-bold mb-6 border-b border-sky-800 pb-2">Navigation</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/"         className="hover:text-sky-400 transition-colors">Accueil</Link></li>
            <li><Link to="/products" className="hover:text-sky-400 transition-colors">Boutique</Link></li>
            <li><Link to="/about"    className="hover:text-sky-400 transition-colors">A propos</Link></li>
            <li><Link to="/contact"  className="hover:text-sky-400 transition-colors">Contact</Link></li>
            <li><Link to="/cart"     className="hover:text-sky-400 transition-colors">Mon Panier</Link></li>
          </ul>
        </div>

  
        <div>
          <h3 className="text-white font-bold mb-6 border-b border-sky-800 pb-2">Mon Compte</h3>
          <ul className="space-y-3 text-sm">
            <li><Link to="/login"    className="hover:text-sky-400 transition-colors">Se connecter</Link></li>
            <li><Link to="/register" className="hover:text-sky-400 transition-colors">Creer un compte</Link></li>
            <li><Link to="/cart"     className="hover:text-sky-400 transition-colors">Mon Panier</Link></li>
            <li><Link to="/contact"  className="hover:text-sky-400 transition-colors">Service client</Link></li>
          </ul>
        </div>

        {/* ── Contact ── */}
        <div>
          <h3 className="text-white font-bold mb-6 border-b border-sky-800 pb-2">Contact</h3>
          <ul className="space-y-3 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-sky-400 mt-0.5">✉</span>
              <span>support@nexcart.com</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-400 mt-0.5">☎</span>
              <span>+213 555 123 456</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-400 mt-0.5">⊙</span>
              <span>Alger, Algerie</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-sky-400 mt-0.5">◷</span>
              <span>Lun - Sam : 9h - 18h</span>
            </li>
          </ul>
        </div>
      </div>

      {/* ── Bottom ── */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-sky-800 flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="text-xs text-slate-400">
          © 2026 <span className="text-sky-400 font-semibold">Nexcart</span>. Tous droits reserves.
        </p>
        
      </div>
    </footer>
  );
};

export default Footer;