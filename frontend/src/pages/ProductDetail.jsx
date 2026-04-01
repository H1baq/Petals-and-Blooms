import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, ShoppingCart } from 'lucide-react';

const ProductDetail = () => {
  const { id } = useParams(); // Grabs the '1' from /product/1
  const [flower, setFlower] = useState(null);

  useEffect(() => {
    axios.get(`http://127.0.0.1:8000/api/products/`) // We'll filter the list for now
      .then(res => {
        const found = res.data.find(p => p.id === parseInt(id));
        setFlower(found);
      });
  }, [id]);

  if (!flower) return <div className="p-20 text-center">Finding your bloom...</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pt-32">
      <Link to="/" className="flex items-center text-gray-500 hover:text-black mb-8 transition">
        <ArrowLeft size={18} className="mr-2" /> Back to Collection
      </Link>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <div className="aspect-[4/5] bg-gray-100 overflow-hidden">
          <img src={flower.image} alt={flower.name} className="w-full h-full object-cover" />
        </div>
        
        <div className="flex flex-col justify-center">
          <span className="text-xs uppercase tracking-widest text-gray-400 mb-2">{flower.category_name}</span>
          <h1 className="text-4xl font-serif text-gray-900 mb-4">{flower.name}</h1>
          <p className="text-2xl text-gray-800 mb-6">Ksh {flower.price.toLocaleString()}</p>
          <p className="text-gray-600 leading-relaxed mb-10">{flower.description}</p>
          
          <button className="w-full bg-gray-900 text-white py-4 flex items-center justify-center space-x-2 hover:bg-black transition">
            <ShoppingCart size={20} />
            <span>Add to Bouquet Bag</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;