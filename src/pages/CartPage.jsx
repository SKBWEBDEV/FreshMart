import React from 'react';
import { useApp } from "../context/AppContext"; // কনটেক্সট ইমপোর্ট করুন

const CartPage = () => {
  // কনটেক্সট থেকে প্রয়োজনীয় স্টেট ও ফাংশন নিয়ে আসা হলো
  const { cart, setCart, setPage, user, showToast } = useApp();

  const subtotal = cart.reduce((sum, item) => sum + (item.price * item.qty), 0);
  const delivery = subtotal > 50 || subtotal === 0 ? 0 : 4.99;
  const total = subtotal + delivery;

  const updateQty = (id, change) => {
    setCart(prev => prev.map(item => {
      if (item.id === id) {
        const newQty = item.qty + change;
        return newQty > 0 ? { ...item, qty: newQty } : item;
      }
      return item;
    }).filter(item => item.qty > 0));
  };

  // চেকআউট বাটনের জন্য প্রটেকশন লজিক
  const handleCheckout = () => {
    if (!user) {
      if (showToast) showToast("⚠️ Please sign in to complete your order!");
      setPage("signin");
    } else {
      setPage("checkout");
    }
  };

  if (cart.length === 0) {
    return (
      <div className="text-center py-20 max-w-7xl mx-auto px-4">
        <span className="text-6xl mb-4 block">🛒</span>
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Your Cart is Empty</h2>
        <button onClick={() => setPage("shop")} className="bg-green-600 text-white font-bold px-6 py-2 rounded-xl mt-4">Shop Now</button>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-gray-800 mb-8">Shopping Cart</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 flex flex-col gap-4">
          {cart.map(item => (
            <div key={item.id} className="bg-white border border-gray-100 rounded-2xl p-4 flex items-center gap-4">
              <span className="text-4xl w-16 h-16 bg-green-50 rounded-xl flex items-center justify-center">{item.img}</span>
              <div className="flex-1">
                <h3 className="font-bold text-gray-800">{item.name}</h3>
                <p className="text-sm text-green-600 font-bold">${item.price}</p>
              </div>
              <div className="flex items-center gap-3 border border-gray-200 rounded-xl p-1 bg-gray-50">
                <button onClick={() => updateQty(item.id, -1)} className="w-8 h-8 font-bold text-gray-600 rounded-lg hover:bg-white flex items-center justify-center">-</button>
                <span className="font-bold text-sm w-4 text-center">{item.qty}</span>
                <button onClick={() => updateQty(item.id, 1)} className="w-8 h-8 font-bold text-gray-600 rounded-lg hover:bg-white flex items-center justify-center">+</button>
              </div>
            </div>
          ))}
        </div>
        <div className="bg-white border border-gray-100 rounded-2xl p-6 h-fit">
          <h3 className="font-bold text-gray-800 mb-4 text-lg">Order Summary</h3>
          <div className="flex flex-col gap-3 border-b border-gray-100 pb-4 text-sm text-gray-600">
            <div className="flex justify-between"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between"><span>Delivery</span><span>{delivery === 0 ? "FREE" : `$${delivery}`}</span></div>
          </div>
          <div className="flex justify-between font-bold text-gray-800 text-lg py-4">
            <span>Total</span><span>${total.toFixed(2)}</span>
          </div>
          {/* প্রটেক্টেড চেকআউট বাটন */}
          <button onClick={handleCheckout} className="w-full bg-green-600 text-white font-bold py-3 rounded-xl hover:bg-green-700 transition-colors">
            Proceed to Checkout
          </button>
        </div>
      </div>
    </div>
  );
};

export default CartPage;