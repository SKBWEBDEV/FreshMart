import { useState, useEffect } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS, BLOGS } from "../data/mockData";
import { ProductCard } from "../components/product/ProductCard";

export const HomePage = () => {
  const { setPage, setSearchQuery } = useApp();
  const [activeSlide, setActiveSlide] = useState(0);
  
  const slides = [
    { bg:"from-green-600 to-emerald-700", title:"Farm Fresh Delivered", sub:"Organic vegetables & fruits direct from local farms", img:"🥦🍅🥕", cta:"Shop Now" },
    { bg:"from-teal-600 to-green-700", title:"50% Off This Week!", sub:"Premium organic selection at unbeatable prices", img:"🍓🍊🍋", cta:"View Deals" },
    { bg:"from-emerald-700 to-teal-600", title:"New Arrivals Daily", sub:"Fresh seasonal produce updated every morning", img:"🥑🫐🍇", cta:"Explore" },
  ];

  useEffect(() => {
    const t = setInterval(() => setActiveSlide(s => (s+1)%3), 4000);
    return () => clearInterval(t);
  }, []);

  const features = [
    { icon:"🌿", title:"100% Organic", desc:"Certified organic produce" },
    { icon:"🚚", title:"Fast Delivery", desc:"Same-day delivery available" },
    { icon:"💰", title:"Best Prices", desc:"Farm-direct pricing" },
    { icon:"🔄", title:"Easy Returns", desc:"48hr return guarantee" },
  ];

  const trending = PRODUCTS.slice(0, 8);

  return (
    <div>
      {/* Hero Slider */}
      <div className="relative overflow-hidden">
        {slides.map((slide, i) => (
          <div key={i} className={`absolute inset-0 transition-opacity duration-700 bg-gradient-to-r ${slide.bg} ${i === activeSlide ? "opacity-100 relative" : "opacity-0"}`}>
            <div className="max-w-7xl mx-auto px-4 py-20 flex flex-col md:flex-row items-center gap-10">
              <div className="flex-1 text-white">
                <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-4 inline-block">🌟 New Season</span>
                <h1 className="text-4xl md:text-6xl font-black leading-tight mb-4">{slide.title}</h1>
                <p className="text-white/80 text-lg mb-8 max-w-md">{slide.sub}</p>
                <button onClick={() => setPage("shop")} className="bg-white text-green-700 font-bold px-8 py-3 rounded-2xl hover:shadow-lg hover:-translate-y-1 transition-all text-lg">
                  {slide.cta} →
                </button>
              </div>
              <div className="text-8xl md:text-9xl animate-bounce">{slide.img}</div>
            </div>
          </div>
        ))}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2">
          {slides.map((_,i) => (
            <button key={i} onClick={() => setActiveSlide(i)} className={`w-2 h-2 rounded-full transition-all ${i===activeSlide ? "bg-white w-6" : "bg-white/50"}`} />
          ))}
        </div>
      </div>

      {/* Features */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-8 grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((f,i) => (
            <div key={i} className="flex items-center gap-3">
              <span className="text-3xl">{f.icon}</span>
              <div>
                <p className="font-bold text-gray-800 text-sm">{f.title}</p>
                <p className="text-xs text-gray-500">{f.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Categories */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-green-600 font-semibold text-sm uppercase tracking-widest">Browse By</p>
            <h2 className="text-3xl font-black text-gray-800">Shop by Category</h2>
          </div>
          <button onClick={() => setPage("shop")} className="text-green-600 font-semibold hover:underline text-sm">View All →</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-4">
          {[
            { name:"Vegetables", icon:"🥦", count:6 },
            { name:"Fruits", icon:"🍎", count:6 },
            { name:"Dairy", icon:"🥛", count:4 },
            { name:"Bakery", icon:"🍞", count:2 },
            { name:"Pantry", icon:"🍯", count:2 },
          ].map((c,i) => (
            <button key={i} onClick={() => { setSearchQuery(""); setPage("shop"); }}
              className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-100 rounded-2xl p-6 text-center hover:shadow-md hover:-translate-y-1 transition-all group">
              <span className="text-4xl block mb-2 group-hover:scale-110 transition-transform">{c.icon}</span>
              <p className="font-bold text-gray-800 text-sm">{c.name}</p>
              <p className="text-xs text-gray-500 mt-1">{c.count} items</p>
            </button>
          ))}
        </div>
      </div>

      {/* Trending */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-green-600 font-semibold text-sm uppercase tracking-widest">This Week</p>
            <h2 className="text-3xl font-black text-gray-800">Trending Products</h2>
          </div>
          <button onClick={() => setPage("shop")} className="text-green-600 font-semibold hover:underline text-sm">View All →</button>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {trending.map(p => <ProductCard key={p.id} product={p} />)}
        </div>
      </div>

      {/* Banner */}
      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="bg-gradient-to-r from-green-600 to-emerald-700 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="text-white">
            <p className="text-sm font-semibold uppercase tracking-widest opacity-80 mb-2">Limited Offer</p>
            <h2 className="text-3xl md:text-4xl font-black mb-3">Get 20% Off Your<br/>First Order!</h2>
            <p className="opacity-80 mb-6">Use code <span className="bg-white/20 px-2 py-1 rounded-lg font-mono font-bold">FRESH20</span> at checkout</p>
            <button onClick={() => setPage("shop")} className="bg-white text-green-700 font-bold px-8 py-3 rounded-2xl hover:shadow-lg transition-all">Shop Now →</button>
          </div>
          <div className="text-8xl">🛒✨</div>
        </div>
      </div>

      {/* Blog Preview */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <p className="text-green-600 font-semibold text-sm uppercase tracking-widest">Our Blog</p>
            <h2 className="text-3xl font-black text-gray-800">Latest Articles</h2>
          </div>
          <button onClick={() => setPage("blog")} className="text-green-600 font-semibold hover:underline text-sm">View All →</button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {BLOGS.map(b => (
            <div key={b.id} className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-md transition-all cursor-pointer group">
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-8 text-center text-5xl group-hover:scale-105 transition-transform">{b.img}</div>
              <div className="p-4">
                <span className="text-xs font-semibold text-green-600">{b.cat}</span>
                <h3 className="font-bold text-gray-800 text-sm mt-1 mb-2 line-clamp-2">{b.title}</h3>
                <p className="text-xs text-gray-400">{b.date}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Newsletter Section */}
      <div className="bg-gray-50 py-16">
        <div className="max-w-xl mx-auto px-4 text-center">
          <span className="text-4xl mb-4 block">📧</span>
          <h2 className="text-3xl font-black text-gray-800 mb-3">Stay Fresh & Updated</h2>
          <p className="text-gray-500 mb-8">Subscribe to get weekly deals, new arrivals, and healthy recipes delivered to your inbox.</p>
          <div className="flex gap-3">
            <input placeholder="Enter your email address" className="flex-1 border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500 transition-colors" />
            {/* এখানে ক্লিক করলে আমাদের তৈরি নতুন নিউজলেটার পেজে চলে যাবে */}
            <button onClick={() => setPage("newsletter")} className="bg-green-600 text-white px-6 py-3 rounded-xl font-semibold hover:bg-green-700 transition-colors whitespace-nowrap">Subscribe</button>
          </div>
        </div>
      </div>
    </div>
  );
};