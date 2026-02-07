import { ShoppingCart, Heart, User, Search } from "lucide-react";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">
        
      
         <div className="flex items-center gap-2">
            <h2 className="text-3xl font-bold text-white tracking-tight">
              Nex<span className="text-sky-400">cart</span>
            </h2>
          </div>

      
        <ul className="hidden md:flex items-center gap-8 text-gray-700 font-medium">
          <li className="hover:text-blue-600 cursor-pointer">Home</li>
          <li className="hover:text-blue-600 cursor-pointer">Categories</li>
          <li className="hover:text-blue-600 cursor-pointer">About</li>
          <li className="hover:text-blue-600 cursor-pointer">Contact</li>
        </ul>

    
        <div className="flex items-center gap-5 text-gray-700">
          <Search className="cursor-pointer hover:text-blue-600" size={20} />
          <User className="cursor-pointer hover:text-blue-600" size={20} />
          <Heart className="cursor-pointer hover:text-blue-600" size={20} />

       
       
          <div className="relative cursor-pointer">
            <ShoppingCart className="hover:text-blue-600" size={22} />
            <span className="absolute -top-2 -right-2 bg-blue-600 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
              2
            </span>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
