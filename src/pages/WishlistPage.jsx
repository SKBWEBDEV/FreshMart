import React from 'react';
import { useApp } from "../context/AppContext";

export const WishlistPage = () => {
  const { wishlist, setWishlist, setCart, setPage, showToast } = useApp();

  if (!wishlist || wishlist.length === 0) return (
    <div className="text-center py-20">
      <h2 className="text-3xl font-bold">Wishlist is empty</h2>
      <button onClick={() => setPage("shop")} className="mt-4 bg-green-600 text-white px-6 py-2 rounded-lg">Browse Shop</button>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-2xl font-bold mb-6">My Wishlist ({wishlist.length})</h1>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {wishlist.map(p => (
          <div key={p?.id} className="border p-4 rounded-2xl">
            <span className="text-4xl">{p?.img || "🍎"}</span>
            <h3 className="font-bold">{p?.name || "Product"}</h3>
            <p className="text-green-600">${p?.price || 0}</p>
            <button onClick={() => { 
                setCart(prev => [...prev, {...p, qty: 1}]); 
                showToast("Added to Cart!"); 
            }} className="w-full bg-green-600 text-white py-2 mt-2 rounded-lg">Add to Cart</button>
          </div>
        ))}
      </div>
    </div>
  );
};