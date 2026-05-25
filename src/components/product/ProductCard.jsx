import { useState } from "react";
import { useApp } from "../../context/AppContext";
import { Stars, Badge } from "../common/Helpers";

export const ProductCard = ({ product }) => {
  const { cart, setCart, wishlist, setWishlist, setPage, setSelectedProduct, showToast, user } = useApp();
  const [added, setAdded] = useState(false);
  const inWish = wishlist.some(w => w.id === product.id);
  const inCart = cart.some(c => c.id === product.id);

  const addToCart = (e) => {
    e.stopPropagation();
    if (!user) { setPage("signin"); return; }
    if (!inCart) {
      setCart(prev => [...prev, { ...product, qty: 1 }]);
    } else {
      setCart(prev => prev.map(c => c.id === product.id ? { ...c, qty: c.qty + 1 } : c));
    }
    setAdded(true);
    showToast(`${product.name} added to cart!`);
    setTimeout(() => setAdded(false), 1500);
  };

  const toggleWish = (e) => {
    e.stopPropagation();
    if (!user) { setPage("signin"); return; }
    setWishlist(prev => inWish ? prev.filter(w => w.id !== product.id) : [...prev, product]);
  };

  return (
    <div
      onClick={() => { setSelectedProduct(product); setPage("product"); }}
      className="bg-white rounded-2xl border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 cursor-pointer group relative"
    >
      <div className="relative bg-gradient-to-br from-green-50 to-emerald-50 p-6 text-center">
        <button onClick={toggleWish} className="absolute top-3 right-3 text-xl transition-transform hover:scale-125">
          {inWish ? "❤️" : "🤍"}
        </button>
        <span className="text-6xl block group-hover:scale-110 transition-transform duration-300">{product.img}</span>
        <div className="absolute top-3 left-3"><Badge text={product.badge} /></div>
      </div>
      <div className="p-4">
        <p className="text-xs text-gray-400 mb-1">{product.category}</p>
        <h3 className="font-bold text-gray-800 text-sm mb-1 line-clamp-1">{product.name}</h3>
        <div className="flex items-center gap-1 mb-2">
          <Stars r={product.rating} />
          <span className="text-xs text-gray-400">({product.reviews})</span>
        </div>
        <div className="flex items-center justify-between">
          <div>
            <span className="text-green-600 font-bold text-lg">${product.price}</span>
            {product.oldPrice && <span className="text-xs text-gray-400 line-through ml-1">${product.oldPrice}</span>}
          </div>
          <button
            onClick={addToCart}
            className={`text-sm font-semibold px-3 py-1.5 rounded-xl transition-all duration-300 ${added ? "bg-green-600 text-white scale-95" : "bg-green-50 text-green-700 hover:bg-green-600 hover:text-white"}`}
          >
            {added ? "✓ Added" : "+ Cart"}
          </button>
        </div>
      </div>
    </div>
  );
};

export const ListProductCard = ({ product }) => {
  const { setPage, setSelectedProduct, cart, setCart, showToast, user } = useApp();
  
  const addToCart = () => {
    if(!user) return;
    setCart(prev => prev.some(c=>c.id===product.id) ? prev.map(c=>c.id===product.id?{...c,qty:c.qty+1}:c) : [...prev,{...product,qty:1}]);
    showToast(`${product.name} added!`);
  };

  return (
    <div onClick={() => { setSelectedProduct(product); setPage("product"); }} className="bg-white rounded-2xl border border-gray-100 p-4 flex items-center gap-4 hover:shadow-md transition-all cursor-pointer">
      <div className="w-20 h-20 bg-green-50 rounded-xl flex items-center justify-center text-4xl flex-shrink-0">{product.img}</div>
      <div className="flex-1 min-w-0">
        <Badge text={product.badge} />
        <h3 className="font-bold text-gray-800 mt-1">{product.name}</h3>
        <div className="flex items-center gap-1 mt-1"><Stars r={product.rating} /><span className="text-xs text-gray-400">({product.reviews})</span></div>
      </div>
      <div className="text-right flex-shrink-0">
        <p className="text-green-600 font-bold text-lg">${product.price}</p>
        {product.oldPrice && <p className="text-xs text-gray-400 line-through">${product.oldPrice}</p>}
        <button onClick={e=>{e.stopPropagation();addToCart();}} className="mt-2 bg-green-600 text-white text-sm px-4 py-1.5 rounded-xl hover:bg-green-700 transition-colors">+ Add</button>
      </div>
    </div>
  );
};