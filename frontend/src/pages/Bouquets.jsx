import { Link } from 'react-router-dom';

const Bouquets = ({ flowers }) => {
  // Define the specific styles you want to showcase
  const styles = [
    { name: 'Wedding', desc: 'Elegant whites and pastels for your big day.', img: '/assets/wedding-thumb.jpg' },
    { name: 'Birthday', desc: 'Vibrant blooms to celebrate another year.', img: '/assets/birthday-thumb.jpg' },
    { name: '100 Roses', desc: 'Grand gestures in red, pink, and white.', img: '/assets/roses-thumb.jpg' },
    { name: 'Arrangements', desc: 'Unique tabletop and gift designs.', img: '/assets/custom-thumb.jpg' }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pt-32 min-h-screen">
      <div className="text-center mb-20">
        <h1 className="text-5xl font-serif mb-4 uppercase tracking-widest text-gray-900">Bouquet Designs</h1>
        <p className="text-gray-400 italic">Explore our specialized collections for every occasion.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        {styles.map((style) => (
          <Link 
            to={`/category/${style.name}`} 
            key={style.name} 
            className="group relative overflow-hidden h-[400px] flex items-center justify-center"
          >
            {/* Background Image - Uses a representative flower from that category if available */}
            <div className="absolute inset-0 z-0">
              <img 
                src={flowers.find(f => f.category_name === style.name)?.image || style.img} 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                alt={style.name}
              />
              <div className="absolute inset-0 bg-black/30 group-hover:bg-black/50 transition-colors duration-500" />
            </div>

            {/* Content */}
            <div className="relative z-10 text-center px-6">
              <h2 className="text-3xl font-serif text-white mb-2 tracking-wider">{style.name}</h2>
              <p className="text-white/80 text-sm mb-6 max-w-xs mx-auto italic">{style.desc}</p>
              <span className="text-white text-[10px] uppercase tracking-[0.3em] border-b border-white pb-1 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                View Collection
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default Bouquets;