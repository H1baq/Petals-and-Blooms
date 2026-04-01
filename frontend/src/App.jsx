import { Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import ProductDetail from './pages/ProductDetail';
import CategoryDetail from './pages/CategoryDetail';
import ShopAll from './pages/ShopAll';  
import Bouquets from './pages/Bouquets';
import About from './pages/About';

// A small sub-component for the Home Grid
const Home = ({ flowers, loading }) => {
  const featuredFlowers = flowers.filter(f => f.is_featured).slice(0, 3);
  const categories = [...new Set(flowers.map(f => f.category_name))];

  return (
    <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20">
      {/* HERO / FEATURED SECTION */}
      {featuredFlowers.length > 0 && (
        <section className="mb-12"> {/* Reduced margin from 20 to 12 */}
          <div className="text-center mb-8 italic">
            <h2 className="text-3xl font-serif border-b inline-block px-8 pb-2">Editor's Choice</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredFlowers.map((flower) => (
              <Link to={`/product/${flower.id}`} key={flower.id} className="group text-center">
                <div className="relative overflow-hidden aspect-[3/4] bg-gray-100 mb-4">
                  <img src={flower.image} className="object-cover w-full h-full group-hover:scale-105 transition-all duration-700" />
                  <div className="absolute top-4 right-4 bg-white px-3 py-1 text-[10px] tracking-widest uppercase">Featured</div>
                </div>
                <h3 className="text-xl font-serif">{flower.name}</h3>
                <p className="text-gray-500">Ksh {Number(flower.price).toLocaleString()}</p>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* CATALOGUE SECTIONS */}
      {categories.map(catName => (
        <section key={catName} className="mb-12 border-t pt-10"> {/* Added top border to define sections better */}
          <div className="text-center mb-10">
            <h2 className="text-2xl font-serif uppercase tracking-[0.2em] mb-2">{catName}</h2>
            <Link to={`/category/${catName}`} className="text-[10px] text-gray-400 hover:text-black transition uppercase tracking-widest border-b border-gray-200 hover:border-black pb-1">
              Explore Collection
            </Link>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
            {flowers
              .filter(f => f.category_name === catName && !f.is_featured)
              .slice(0, 4)
              .map((flower) => (
                <Link to={`/product/${flower.id}`} key={flower.id} className="group text-center">
                  <div className="aspect-square overflow-hidden bg-gray-50 mb-3">
                    <img src={flower.image} className="object-cover w-full h-full group-hover:opacity-90 transition duration-500" />
                  </div>
                  <h4 className="text-sm font-medium text-gray-800 tracking-tight">{flower.name}</h4>
                  <p className="text-xs text-gray-500 mt-1">Ksh {Number(flower.price).toLocaleString()}</p>
                </Link>
            ))}
          </div>
        </section>
      ))}
    </main>
  );

};


function App() {
  const [flowers, setFlowers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/products/')
      .then(res => { setFlowers(res.data); setLoading(false); });
  }, []);

  return (
    <div className="min-h-screen bg-boutique-white">
      <Navbar />
      <Routes>
        <Route path="/" element={<Home flowers={flowers} loading={loading} />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/category/:slug" element={<CategoryDetail />} />
        <Route path="/shop" element={<ShopAll flowers={flowers} />} />
        <Route path="/bouquets" element={<Bouquets flowers={flowers} />} />
        <Route path="/about" element={<About />} />
      </Routes>
    </div>
  );
}

export default App;