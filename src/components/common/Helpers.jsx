import React from 'react';

export const Stars = ({ r }) => (
  <span className="flex items-center gap-0.5">
    {[1, 2, 3, 4, 5].map(i => (
      <span key={i} className={`text-sm ${i <= Math.round(r) ? "text-yellow-400" : "text-gray-200"}`}>★</span>
    ))}
  </span>
);

export const Badge = ({ text }) => {
  const colors = {
    "Organic": "bg-green-100 text-green-700",
    "Fresh": "bg-blue-100 text-blue-700",
    "Hot Deal": "bg-red-100 text-red-700",
    "Best Seller": "bg-orange-100 text-orange-700",
    "Artisan": "bg-purple-100 text-purple-700",
    "Raw": "bg-amber-100 text-amber-700",
    "Free Range": "bg-teal-100 text-teal-700",
    "Probiotic": "bg-pink-100 text-pink-700",
    "Aged": "bg-yellow-100 text-yellow-700",
    "Fresh Baked": "bg-lime-100 text-lime-700",
    "Extra Virgin": "bg-emerald-100 text-emerald-700",
  };
  return <span className={`text-xs font-semibold px-2 py-0.5 rounded-full ${colors[text] || "bg-gray-100 text-gray-600"}`}>{text}</span>;
};

export const Toast = ({ msg, onClose }) => (
  <div className="fixed bottom-6 right-6 z-50 bg-green-600 text-white px-5 py-3 rounded-xl shadow-2xl flex items-center gap-3 animate-bounce-in">
    <span className="text-lg">✓</span>
    <span className="font-medium">{msg}</span>
    <button onClick={onClose} className="ml-2 opacity-70 hover:opacity-100 text-lg leading-none">×</button>
  </div>
);