import { ShoppingBag, Search, Flower2 } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';

const Navbar = () => {

    const navLinkStyles = ({ isActive }) => 
    `text-xs uppercase tracking-[0.2em] transition-colors duration-300 ${
      isActive ? 'text-black border-b border-black pb-1' : 'text-gray-400 hover:text-black'
    }`;

  return (
    <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-md border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <Flower2 size={24} className="text-gray-800" />
            <span className="text-xl font-serif tracking-tight text-gray-900">Petals & Blooms</span>
          </Link>

          {/* Center Navigation */}
          <div className="hidden md:flex space-x-12">
            <NavLink to="/" className={navLinkStyles}>Home</NavLink>
            <NavLink to="/shop" className={navLinkStyles}>Shop All</NavLink>
            <NavLink to="/about" className={navLinkStyles}>About</NavLink>
            <NavLink to="/bouquets" className={navLinkStyles}>Bouquets</NavLink>
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-6 text-gray-700">
            <button className="hover:text-black transition">
              <Search size={20} strokeWidth={1.5} />
            </button>
            <button className="hover:text-black transition relative">
              <ShoppingBag size={20} strokeWidth={1.5} />
              {/* Optional: Shopping Cart Badge */}
              <span className="absolute -top-1 -right-1 bg-black text-white text-[8px] w-3 h-3 rounded-full flex items-center justify-center">0</span>
            </button>
          </div>

        </div>
      </div>
    </nav>
  );
};
export default Navbar;
