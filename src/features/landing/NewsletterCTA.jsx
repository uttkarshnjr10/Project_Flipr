import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Home, Globe } from 'lucide-react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../api/endpoints';

const NewsletterCTA = () => {
  const [email, setEmail] = useState('');

  const handleSubscribe = async (e) => {
    e.preventDefault();
    if (!email) return;
    try {
      await httpClient.post(ENDPOINTS.NEWSLETTER, { email });
      alert('Subscribed successfully!');
      setEmail('');
    } catch (error) {
      alert('Subscription failed. Email might be already subscribed.');
    }
  };

  return (
    <>
      <section className="relative py-32 bg-fixed bg-center bg-cover bg-no-repeat flex items-center justify-center" style={{ backgroundImage: 'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80")', height: '500px' }}>
        <div className="absolute inset-0 bg-black/50"></div>
        <div className="relative z-10 text-center max-w-4xl px-4">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-snug drop-shadow-lg">Learn how we list, stage,<br/>and design homes to sell faster.</h2>
            <button className="bg-white text-blue-600 font-bold text-sm px-10 py-3.5 rounded shadow-lg hover:bg-gray-100 uppercase tracking-widest">Learn More</button>
        </div>
      </section>

      <section className="bg-blue-600 py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col lg:flex-row items-center justify-between gap-8">
            <div className="flex flex-wrap justify-center gap-8 text-white text-sm font-medium">
                <a href="#home">Home</a><a href="#services">Services</a><a href="#projects">Projects</a><a href="#testimonials">Testimonials</a>
            </div>
            <div className="flex flex-col sm:flex-row items-center sm:items-start gap-4">
                <span className="text-white text-base font-medium mt-2">Subscribe for updates</span>
                <form onSubmit={handleSubscribe} className="flex flex-col w-full sm:w-64 gap-2">
                    <input type="email" placeholder="Enter your email address" value={email} onChange={(e) => setEmail(e.target.value)} className="w-full px-4 py-3 bg-white border border-transparent rounded text-gray-700 text-sm shadow-sm" />
                    <button type="submit" className="w-full bg-blue-700 text-white font-semibold py-2.5 rounded hover:bg-blue-800 shadow-sm">Subscribe</button>
                </form>
            </div>
        </div>
      </section>

      <footer className="bg-[#1F2937] text-white py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
             <div className="flex flex-col items-center md:items-start gap-2 order-3 md:order-1">
                <span className="text-[10px] text-gray-400 uppercase tracking-widest">All Rights Reserved 2023</span>
             </div>
             <div className="flex items-center gap-2 order-1 md:order-2">
                 <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center"><Home size={14} strokeWidth={2.5}/></div>
                 <span className="font-bold text-lg tracking-tight">Real Trust</span>
             </div>
             <div className="flex space-x-3 order-2 md:order-3">
                 <Twitter size={16} /><Facebook size={16} /><Globe size={16} /><Instagram size={16} />
             </div>
        </div>
      </footer>
    </>
  );
};
export default NewsletterCTA;