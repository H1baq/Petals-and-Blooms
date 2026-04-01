import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";         
import axios from "axios";
import { ArrowLeft } from "lucide-react";

const CategoryDetail = () => {
  const { slug } = useParams(); 
  const [flowers, setFlowers] = useState([]);

  useEffect(() => {
    axios.get('http://127.0.0.1:8000/api/products/')
      .then(res => {
        // Filter flowers by the category name in the URL
        const filtered = res.data.filter(f => f.category_name === slug);
        setFlowers(filtered);
      });
  }, [slug]);

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pt-32 min-h-screen">
      <Link to="/" className="flex items-center text-gray-400 hover:text-black mb-12 transition uppercase text-xs tracking-widest">
        <ArrowLeft size={14} className="mr-2" /> Back to Boutique
      </Link>

      <div className="text-center mb-16">
        <h1 className="text-4xl font-serif uppercase tracking-[0.3em] mb-2">{slug}</h1>
        <p className="text-gray-400 italic">Hand-picked arrangements for this collection</p>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
        {flowers.map((flower) => (
          <Link to={`/product/${flower.id}`} key={flower.id} className="group text-center">
            <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-4">
              <img src={flower.image} alt={flower.name} className="object-cover w-full h-full group-hover:scale-105 transition duration-700" />
            </div>
            <h3 className="text-sm font-medium tracking-tight">{flower.name}</h3>
            <p className="text-xs text-gray-500 mt-1 font-mono">Ksh {Number(flower.price).toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default CategoryDetail;