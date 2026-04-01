import {  MessageCircle, Phone, Heart, Globe, Sparkles } from 'lucide-react';

const About = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12 pt-32 min-h-screen">
      {/* Brand Mission Header */}
      <div className="text-center max-w-3xl mx-auto mb-20">
        <span className="text-[10px] uppercase tracking-[0.4em] text-gray-400 mb-4 block">Our Story</span>
        <h1 className="text-5xl font-serif mb-8 text-gray-900 leading-tight">
          Bringing the Beauty of Kenyan Blooms to Your Digital Doorstep.
        </h1>
        <p className="text-gray-600 leading-relaxed text-lg italic">
          "At Petals & Blooms, we believe every flower tells a story. Whether it's a silent 'I love you' or a vibrant 'Happy Birthday,' we curate premium arrangements that bridge the gap between virtual convenience and physical emotion."
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-start">
        {/* Left Side: What we Serve */}
        <div className="space-y-12">
          <div>
            <div className="flex items-center mb-4 space-x-3">
              <Sparkles size={20} className="text-gray-400" />
              <h2 className="text-xl font-serif uppercase tracking-widest">Our Service</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              We specialize in high-fidelity floral designs—from minimalist single-stem aesthetics to grand 100-rose statements. As a digital-first boutique, we ensure every petal is sourced fresh from local Kenyan farms and delivered with the same elegance you see on your screen.
            </p>
          </div>

          <div>
            <div className="flex items-center mb-4 space-x-3">
              <Heart size={20} className="text-gray-400" />
              <h2 className="text-xl font-serif uppercase tracking-widest">Our Aim</h2>
            </div>
            <p className="text-gray-600 leading-relaxed">
              Our goal is to modernize the gifting experience in Kenya. We aim to provide a seamless, premium interface where choosing the perfect bouquet is as joyful as receiving one. No maps, no traffic—just pure, seasonal beauty.
            </p>
          </div>
        </div>

        {/* Right Side: Contact & Socials */}
        <div className="bg-gray-50 p-10 rounded-sm">
          <h2 className="text-2xl font-serif mb-8 text-center">Connect With Us</h2>
          
          <div className="space-y-6">
            {/* Phone/WhatsApp */}
            <a href="tel:0707301008" className="flex items-center justify-between p-4 bg-white border border-gray-100 hover:border-black transition-all group">
              <div className="flex items-center space-x-4">
                <Phone size={18} className="text-gray-400 group-hover:text-black" />
                <span className="text-sm tracking-widest uppercase">Call Us</span>
              </div>
              <span className="text-sm font-medium">0707 301 008</span>
            </a>

           

            {/* TikTok */}
            <a href="https://tiktok.com" target="_blank" className="flex items-center justify-between p-4 bg-white border border-gray-100 hover:border-black transition-all group">
              <div className="flex items-center space-x-4">
                <Globe size={18} className="text-gray-400 group-hover:text-black" />
                <span className="text-sm tracking-widest uppercase">TikTok</span>
              </div>
              <span className="text-sm text-gray-400 italic">@petalsnblooms_ke</span>
            </a>

            {/* WhatsApp Direct */}
            <a href="https://wa.me/254707301008" className="flex items-center justify-between p-4 bg-black text-white hover:bg-gray-800 transition-all">
              <div className="flex items-center space-x-4">
                <MessageCircle size={18} />
                <span className="text-sm tracking-widest uppercase">WhatsApp Message</span>
              </div>
            </a>
          </div>

          <div className="mt-12 text-center">
            <p className="text-[10px] text-gray-400 uppercase tracking-[0.2em]">Based in Nairobi, Serving Everywhere.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default About; 