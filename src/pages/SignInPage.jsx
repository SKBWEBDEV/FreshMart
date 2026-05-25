import React, { useState } from 'react';
import { useApp } from "../context/AppContext";

const SignInPage = () => {
  const { setUser, setUsers, users, setPage, showToast } = useApp();
  const [isSignUp, setIsSignUp] = useState(false);
  const [data, setData] = useState({ name: "", email: "", password: "" });

  const handleSubmit = (e) => {
    e.preventDefault();
    
    // ভ্যালিডেশন
    if (!data.email || !data.password) {
      showToast("⚠️ Please fill in all fields!");
      return;
    }

    if (isSignUp) {
      // সাইন-আপ লজিক
      const emailExists = users.find(u => u.email === data.email);
      if (emailExists) {
        showToast("❌ Email already registered!");
      } else {
        setUsers([...users, data]);
        showToast("🎉 Account created! Please login.");
        setIsSignUp(false); // লগইন মোডে ফেরত পাঠাও
      }
    } else {
      // লগইন লজিক
      const foundUser = users.find(u => u.email === data.email);
      
      if (!foundUser) {
        showToast("❌ User not found! Register first.");
      } else if (foundUser.password !== data.password) {
        showToast("❌ Incorrect password!");
      } else {
        setUser(foundUser);
        showToast("✅ Login successful!");
        setPage("home");
      }
    }
  };

  return (
    <div className="max-w-md mx-auto px-4 py-20">
      <div className="bg-white border border-gray-100 rounded-3xl p-8 shadow-sm">
        <h2 className="text-2xl font-black text-gray-800 mb-6 text-center">
          {isSignUp ? "Create Account" : "Welcome Back"}
        </h2>
        
        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          {isSignUp && (
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase">Full Name</label>
              <input type="text" className="w-full border rounded-xl px-4 py-3 mt-1" 
                onChange={e => setData({...data, name: e.target.value})} required />
            </div>
          )}
          
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase">Email</label>
            <input type="email" className="w-full border rounded-xl px-4 py-3 mt-1" 
              onChange={e => setData({...data, email: e.target.value})} required />
          </div>

          <div>
            <label className="text-xs font-bold text-gray-600 uppercase">Password</label>
            <input type="password" className="w-full border rounded-xl px-4 py-3 mt-1" 
              onChange={e => setData({...data, password: e.target.value})} required />
          </div>

          <button type="submit" className="bg-green-600 text-white font-bold py-3 rounded-xl mt-2 hover:bg-green-700">
            {isSignUp ? "Sign Up" : "Sign In"}
          </button>
        </form>

        <p className="text-center text-sm mt-6">
          {isSignUp ? "Already have an account?" : "Don't have an account?"}
          <button onClick={() => setIsSignUp(!isSignUp)} className="text-green-600 font-bold ml-1 hover:underline">
            {isSignUp ? "Sign In" : "Sign Up"}
          </button>
        </p>
      </div>
    </div>
  );
};

export default SignInPage;