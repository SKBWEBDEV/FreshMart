import { useState } from "react"; // এটি মিসিং ছিল
import { useApp } from "../context/AppContext"; // আপনার পাথ অনুযায়ী ঠিক করা হলো

export const CheckoutPage = () => { // এখানে export const যুক্ত করা হলো
  const { cart, setCart, setPage, showToast } = useApp();
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ name:"", email:"", phone:"", address:"", city:"", zip:"", card:"", expiry:"", cvv:"" });
  
  const subtotal = cart ? cart.reduce((s,c) => s + c.price * c.qty, 0) : 0;
  const delivery = subtotal >= 50 || subtotal === 0 ? 0 : 4.99;

  const placeOrder = () => {
    if (cart.length === 0) return;
    setStep(3);
    setCart([]);
    if (showToast) showToast("🎉 Order placed successfully!");
  };

  if (step === 3) return (
    <div className="max-w-lg mx-auto px-4 py-20 text-center">
      <div className="w-24 h-24 bg-green-100 rounded-full flex items-center justify-center text-5xl mx-auto mb-6 animate-bounce">✅</div>
      <h2 className="text-3xl font-black text-gray-800 mb-3">Order Placed!</h2>
      <p className="text-gray-500 mb-2">Thank you for your purchase. Your order is confirmed.</p>
      <p className="text-green-600 font-bold mb-8">Order #ORD-{Math.floor(Math.random()*9000+1000)}</p>
      <button onClick={() => setPage("home")} className="bg-green-600 text-white font-bold px-8 py-3 rounded-2xl hover:bg-green-700 transition-colors">Back to Home</button>
    </div>
  );

  return (
    <div className="max-w-5xl mx-auto px-4 py-8">
      <h1 className="text-3xl font-black text-gray-800 mb-8">Checkout</h1>
      
      {/* Steps Indicator */}
      <div className="flex items-center mb-10">
        {["Shipping","Payment","Confirm"].map((s,i) => (
          <div key={i} className="flex items-center flex-1">
            <div className={`w-9 h-9 rounded-full flex items-center justify-center font-bold text-sm transition-all ${step > i ? "bg-green-600 text-white" : step === i+1 ? "bg-green-600 text-white" : "bg-gray-200 text-gray-500"}`}>{step > i+1 ? "✓" : i+1}</div>
            <span className={`ml-2 text-sm font-medium hidden sm:block ${step === i+1 ? "text-green-700" : "text-gray-400"}`}>{s}</span>
            {i < 2 && <div className={`flex-1 h-0.5 mx-3 ${step > i+1 ? "bg-green-600" : "bg-gray-200"}`} />}
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          {step === 1 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-black text-xl text-gray-800 mb-5">📍 Shipping Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[["Full Name","name","text"],["Email","email","email"],["Phone","phone","tel"],["Address","address","text"],["City","city","text"],["ZIP Code","zip","text"]].map(([label, key, type]) => (
                  <div key={key} className={key === "address" ? "sm:col-span-2" : ""}>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">{label}</label>
                    <input type={type} value={form[key]} onChange={e => setForm({...form, [key]: e.target.value})}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 transition-colors" />
                  </div>
                ))}
              </div>
              <button onClick={() => setStep(2)} className="mt-6 bg-green-600 text-white font-bold px-8 py-3 rounded-2xl hover:bg-green-700 transition-colors">Continue to Payment →</button>
            </div>
          )}
          {step === 2 && (
            <div className="bg-white rounded-2xl border border-gray-100 p-6">
              <h2 className="font-black text-xl text-gray-800 mb-5">💳 Payment Details</h2>
              <div className="grid grid-cols-1 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-1">Card Number</label>
                  <input placeholder="1234 5678 9012 3456" value={form.card} onChange={e => setForm({...form, card: e.target.value})}
                    className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 transition-colors" />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">Expiry Date</label>
                    <input placeholder="MM/YY" value={form.expiry} onChange={e => setForm({...form, expiry: e.target.value})}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 transition-colors" />
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-1">CVV</label>
                    <input placeholder="123" value={form.cvv} onChange={e => setForm({...form, cvv: e.target.value})}
                      className="w-full border border-gray-200 rounded-xl px-3 py-2.5 text-sm outline-none focus:border-green-500 transition-colors" />
                  </div>
                </div>
              </div>
              <div className="flex gap-3 mt-6">
                <button onClick={() => setStep(1)} className="border border-gray-200 text-gray-600 font-semibold px-6 py-2.5 rounded-2xl hover:bg-gray-50 transition-colors">← Back</button>
                <button onClick={placeOrder} className="flex-1 bg-green-600 text-white font-bold px-8 py-3 rounded-2xl hover:bg-green-700 transition-colors">Place Order ✓</button>
              </div>
            </div>
          )}
        </div>

        {/* Summary Sidebar */}
        <div className="bg-white rounded-2xl border border-gray-100 p-6 h-fit">
          <h3 className="font-black text-gray-800 mb-4">Order Summary</h3>
          <div className="space-y-2 mb-4 max-h-60 overflow-y-auto">
            {cart && cart.map(item => (
              <div key={item.id} className="flex items-center gap-2 text-sm">
                <span className="text-xl">{item.img}</span>
                <span className="flex-1 text-gray-700 truncate">{item.name} ×{item.qty}</span>
                <span className="font-semibold text-gray-800">${(item.price*item.qty).toFixed(2)}</span>
              </div>
            ))}
          </div>
          <div className="border-t border-gray-100 pt-4 space-y-2 text-sm">
            <div className="flex justify-between text-gray-600"><span>Subtotal</span><span>${subtotal.toFixed(2)}</span></div>
            <div className="flex justify-between text-gray-600"><span>Delivery</span><span className={delivery===0?"text-green-600 font-semibold":""}>{delivery===0?"FREE":`$${delivery.toFixed(2)}`}</span></div>
            <div className="flex justify-between font-black text-gray-800 text-lg pt-2 border-t border-gray-100"><span>Total</span><span className="text-green-600">${(subtotal+delivery).toFixed(2)}</span></div>
          </div>
        </div>
      </div>
    </div>
  );
};