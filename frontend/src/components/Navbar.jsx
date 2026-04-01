import { ShoppingBag, Search, Menu } from 'lucide-react';

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-2xl font-serif tracking-tighter text-leaf-green">
              Petals & Blooms
            </span>
          </div>

          {/* Desktop Menu */}
          <div className="hidden md:flex space-x-8 text-sm uppercase tracking-widest text-gray-600">
            <a href="#" className="hover:text-leaf-green transition">Shop All</a>
            <a href="#" className="hover:text-leaf-green transition">Bouquets</a>
            <a href="#" className="hover:text-leaf-green transition">About</a>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5 text-gray-700">
            <Search size={20} className="cursor-pointer hover:text-leaf-green" />
            <div className="relative cursor-pointer group">
              <ShoppingBag size={20} className="group-hover:text-leaf-green" />
              <span className="absolute -top-2 -right-2 bg-leaf-green text-white text-[10px] rounded-full h-4 w-4 flex items-center justify-center font-bold">
                0
              </span>
            </div>
            <Menu size={20} className="md:hidden cursor-pointer" />
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
