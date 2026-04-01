import { Routes, Route, Link } from 'react-router-dom';
import { useState, useEffect } from 'react';
import axios from 'axios';
import Navbar from './components/Navbar';
import ProductDetail from './pages/ProductDetail';

// A small sub-component for the Home Grid
const Home = ({ flowers, loading }) => (
  <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-24">
    <div className="mb-16 text-center">
      <h1 className="text-6xl font-serif text-gray-900 mb-4">Elegance in Every Petal</h1>
      <p className="text-gray-500 max-w-xl mx-auto italic">Locally sourced bouquets delivered to your door.</p>
    </div>

    {loading ? (
      <div className="text-center p-20">Loading...</div>
    ) : (
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20">
        {flowers.map((flower) => (
          <Link to={`/product/${flower.id}`} key={flower.id} className="group cursor-pointer">
            <div className="relative overflow-hidden aspect-[4/5] bg-gray-100 mb-4">
              <img src={flower.image} className="object-cover w-full h-full group-hover:scale-105 transition-all duration-700" />
            </div>
            <h3 className="text-lg font-medium text-gray-800">{flower.name}</h3>
            <p className="text-gray-500">Ksh {flower.price.toLocaleString()}</p>
          </Link>
        ))}
      </div>
    )}
  </main>
);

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
      </Routes>
    </div>
  );
}

export default App;