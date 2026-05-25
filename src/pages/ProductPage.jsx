import { useState } from "react";
import { useApp } from "../context/AppContext";
import { PRODUCTS } from "../data/mockData";
import { ProductCard } from "../components/product/ProductCard";
import { Badge } from "../components/ui/Badge"; // যদি থাকে
import { Stars } from "../components/ui/Stars"; // যদি থাকে

export const ProductPage = () => {
  const { selectedProduct: p, cart, setCart, wishlist, setWishlist, showToast, user, setPage } = useApp();
  const [qty, setQty] = useState(1);
  const [tab, setTab] = useState("desc");

  if (!p) return null;
  const inWish = wishlist.some(w => w.id === p.id);

  const addToCart = () => {
    // লগইন চেক
    if (!user) {
      if (showToast) showToast("⚠️ Please sign in to add items to cart!");
      setPage("signin");
      return;
    }

    setCart(prev => {
      const ex = prev.find(c => c.id === p.id);
      if (ex) return prev.map(c => c.id === p.id ? { ...c, qty: c.qty + qty } : c);
      return [...prev, { ...p, qty }];
    });
    
    if (showToast) showToast(`🎉 ${p.name} added to cart!`);
  };

  const toggleWishlist = () => {
    // লগইন চেক
    if (!user) {
      if (showToast) showToast("⚠️ Please sign in to add to wishlist!");
      setPage("signin");
      return;
    }
    
    setWishlist(prev => {
      const isAlreadyIn = prev.some(w => w.id === p.id);
      if (isAlreadyIn) {
        showToast("Removed from wishlist");
        return prev.filter(w => w.id !== p.id);
      } else {
        showToast("Added to wishlist ❤️");
        return [...prev, p];
      }
    });
  };

  const related = PRODUCTS.filter(pr => pr.category === p.category && pr.id !== p.id).slice(0, 4);

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <button onClick={() => setPage("shop")} className="flex items-center gap-2 text-green-600 font-semibold mb-6 hover:underline text-sm">← Back to Shop</button>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-16">
        {/* Image */}
        <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl flex items-center justify-center p-16">
          <span className="text-[10rem] drop-shadow-lg">{p.img}</span>
        </div>
        
        {/* Info */}
        <div>
          <div className="flex items-center gap-2 mb-2">
            <span className="text-sm text-gray-500">{p.category}</span>
            <Badge text={p.badge} />
          </div>
          <h1 className="text-3xl font-black text-gray-800 mb-3">{p.name}</h1>
          <div className="flex items-center gap-2 mb-4">
            <Stars r={p.rating} />
            <span className="text-sm text-gray-500">{p.rating} ({p.reviews} reviews)</span>
          </div>
          <div className="flex items-baseline gap-3 mb-6">
            <span className="text-4xl font-black text-green-600">${p.price}</span>
            {p.oldPrice && (
              <>
                <span className="text-xl text-gray-400 line-through">${p.oldPrice}</span>
                <span className="bg-red-100 text-red-600 text-sm font-bold px-2 py-0.5 rounded-lg">
                  {Math.round((1 - p.price/p.oldPrice)*100)}% OFF
                </span>
              </>
            )}
          </div>
          <div className="flex items-center gap-3 mb-6">
            <div className="flex items-center border border-gray-200 rounded-xl overflow-hidden">
              <button onClick={() => setQty(q => Math.max(1, q-1))} className="px-4 py-2 text-lg font-bold hover:bg-gray-50 transition-colors">−</button>
              <span className="px-4 py-2 font-bold text-gray-800 min-w-[3rem] text-center">{qty}</span>
              <button onClick={() => setQty(q => q+1)} className="px-4 py-2 text-lg font-bold hover:bg-gray-50 transition-colors">+</button>
            </div>
            <span className="text-sm text-gray-500">{p.stock} in stock</span>
          </div>
          <div className="flex gap-3 mb-6">
            <button onClick={addToCart} className="flex-1 bg-green-600 text-white font-bold py-3 rounded-2xl hover:bg-green-700 transition-all hover:shadow-lg text-lg">🛒 Add to Cart</button>
            <button onClick={toggleWishlist} className={`px-5 py-3 rounded-2xl border-2 transition-all text-2xl ${inWish ? "border-red-300 bg-red-50" : "border-gray-200 hover:border-red-300"}`}>
              {inWish ? "❤️" : "🤍"}
            </button>
          </div>
          {/* ... বাকি UI কোড আগের মতোই থাকবে ... */}
        </div>
      </div>
      {/* ... ট্যাব এবং রিলেটেড প্রোডাক্ট অংশ আগের মতোই থাকবে ... */}
    </div>
  );
};