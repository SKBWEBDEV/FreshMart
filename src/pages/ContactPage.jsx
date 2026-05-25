import React from 'react';

const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 py-12">
      <div className="text-center max-w-xl mx-auto mb-12">
        <h1 className="text-4xl font-black text-gray-800 mb-3">Get In Touch</h1>
        <p className="text-gray-500">Have any questions, feedback, or complaints? Reach out to us, our team is always ready to help you!</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
        <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center">
          <span className="text-3xl mb-2 block">📍</span>
          <h4 className="font-bold text-gray-800 mb-1">Our Location</h4>
          <p className="text-sm text-gray-500">123 Farm Lane, Green Valley, CA 90210</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center">
          <span className="text-3xl mb-2 block">📞</span>
          <h4 className="font-bold text-gray-800 mb-1">Phone Number</h4>
          <p className="text-sm text-gray-500">+1 (800) 555-FRESH</p>
        </div>
        <div className="bg-white p-6 rounded-2xl border border-gray-100 text-center">
          <span className="text-3xl mb-2 block">✉️</span>
          <h4 className="font-bold text-gray-800 mb-1">Email Address</h4>
          <p className="text-sm text-gray-500">hello@freshmart.com</p>
        </div>
      </div>

      <div className="bg-white rounded-3xl border border-gray-100 max-w-2xl mx-auto p-8 md:p-10 shadow-sm">
        <h3 className="text-2xl font-black text-gray-800 mb-6">Send Us A Message</h3>
        <form className="flex flex-col gap-4" onSubmit={(e) => e.preventDefault()}>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase mb-1 block">Full Name</label>
              <input type="text" placeholder="John Doe" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500" />
            </div>
            <div>
              <label className="text-xs font-bold text-gray-600 uppercase mb-1 block">Email</label>
              <input type="email" placeholder="john@example.com" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500" />
            </div>
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase mb-1 block">Subject</label>
            <input type="text" placeholder="How can we help?" className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500" />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-600 uppercase mb-1 block">Message</label>
            <textarea rows="4" placeholder="Write your message here..." className="w-full border border-gray-200 rounded-xl px-4 py-3 text-sm outline-none focus:border-green-500 resize-none"></textarea>
          </div>
          <button className="bg-green-600 text-white font-semibold py-3 rounded-xl hover:bg-green-700 transition-colors mt-2">Send Message</button>
        </form>
      </div>
    </div>
  );
};

export default ContactPage;