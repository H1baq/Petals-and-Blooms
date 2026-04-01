import { Link } from "react-router-dom";

const ShopAll = ({flowers}) => {
    return (<div className="max-w-7xl mx-auto px-4 py-12 pt-32 min-h-screen">
      <div className="text-center mb-16">
        <h1 className="text-4xl font-serif uppercase tracking-[0.3em] mb-4">The Full Collection</h1>
        <p className="text-gray-500 italic text-sm">Browse our complete range of Kenyan blooms.</p>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-12">
        {flowers.map((flower) => (
          <Link to={`/product/${flower.id}`} key={flower.id} className="group text-center">
            <div className="aspect-[3/4] overflow-hidden bg-gray-50 mb-4">
              <img src={flower.image} alt={flower.name} className="object-cover w-full h-full group-hover:scale-105 transition duration-700" />
            </div>
            <h3 className="text-sm font-medium">{flower.name}</h3>
            <p className="text-xs text-gray-500 mt-1">Ksh {Number(flower.price).toLocaleString()}</p>
          </Link>
        ))}
      </div>
    </div>
  );
};
export default ShopAll;