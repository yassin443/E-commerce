import React from 'react';
import { Facebook, Twitter, Dribbble, Globe, Send } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-sky-900 text-slate-300 py-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        
        {/* Section Logo et Newsletter */}
        <div className="space-y-6">
          <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Nex<span className="text-sky-400">cart</span>
            </h2>
          </div>
          <p className="text-sm leading-relaxed max-w-xs">
            We have expertise in building scalable, high performance e-commerce applications.
          </p>
          
          <div className="space-y-3">
            <h3 className="font-semibold text-white">We Are Ready to help</h3>
            <div className="flex w-full max-w-sm bg-white rounded-md overflow-hidden p-1 shadow-inner">
              <input 
                type="email" 
                placeholder="Enter Your Email" 
                className="flex-grow px-3 py-2 text-slate-800 outline-none text-sm"
              />
              <button className="bg-sky-500 hover:bg-sky-600 text-white px-4 py-2 rounded transition-colors text-sm font-medium flex items-center gap-2">
                Subscribe
              </button>
            </div>
          </div>

          <div className="space-y-3">
            <h3 className="font-semibold text-white">Social Media</h3>
            <div className="flex gap-3">
              <a href="#" className="p-2 bg-blue-600 text-white rounded-full hover:scale-110 transition-transform">
                <Facebook size={18} />
              </a>
              <a href="#" className="p-2 bg-sky-400 text-white rounded-full hover:scale-110 transition-transform">
                <Twitter size={18} />
              </a>
              <a href="#" className="p-2 bg-pink-500 text-white rounded-full hover:scale-110 transition-transform">
                <Dribbble size={18} />
              </a>
              <a href="#" className="p-2 bg-indigo-600 text-white rounded-full hover:scale-110 transition-transform">
                <Globe size={18} />
              </a>
            </div>
          </div>
        </div>

        {/* Liens - Information */}
        <div>
          <h3 className="text-white font-bold mb-6 border-b border-sky-800 pb-2">Information</h3>
          <ul className="space-y-3 text-sm">
            {['About Us', 'Delivery Information', 'Privacy Policy', 'Terms & Conditions', 'Return Policy', 'Become seller', 'Vendor profile'].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-sky-400 transition-colors inline-block">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Liens - Quick Links */}
        <div>
          <h3 className="text-white font-bold mb-6 border-b border-sky-800 pb-2">Quick Links</h3>
          <ul className="space-y-3 text-sm">
            {['Your Account', 'Returns & Exchanges', 'Return Center', 'Purchase History', 'Latest News Blog', 'Advertise your products', 'Sell product'].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-sky-400 transition-colors inline-block">{item}</a>
              </li>
            ))}
          </ul>
        </div>

        {/* Liens - My Accounts */}
        <div>
          <h3 className="text-white font-bold mb-6 border-b border-sky-800 pb-2">My Accounts</h3>
          <ul className="space-y-3 text-sm">
            {['My account', 'Shopping Cart', 'Wishlist', 'Order History', 'International Orders', 'Your account', 'Your orders'].map((item) => (
              <li key={item}>
                <a href="#" className="hover:text-sky-400 transition-colors inline-block">{item}</a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Barre de pied de page */}
      <div className="max-w-7xl mx-auto mt-12 pt-6 border-t border-sky-800 flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-xs">
          © Copyright 2026. All rights reserved. <span className="text-sky-400 font-medium">Themetags</span>
        </p>
        
        {/* Logos de paiement simplifiés */}
        <div className="flex gap-4 items-center opacity-80">
          <div className="bg-slate-200 px-2 py-1 rounded text-[10px] font-black text-blue-800">VISA</div>
          <div className="bg-slate-200 px-2 py-1 rounded text-[10px] font-black text-red-500">MASTERCARD</div>
          <div className="bg-slate-200 px-2 py-1 rounded text-[10px] font-black text-orange-500">PAYONEER</div>
          <div className="bg-slate-200 px-2 py-1 rounded text-[10px] font-black text-blue-600">PAYPAL</div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;