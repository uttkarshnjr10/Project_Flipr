import React, { useState } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../utils/constants';

const HeroSection = () => {
  const [formData, setFormData] = useState({ fullName: '', email: '', mobileNumber: '', city: '' });

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await httpClient.post(ENDPOINTS.CONTACT, formData);
      alert('Request sent successfully!');
      setFormData({ fullName: '', email: '', mobileNumber: '', city: '' });
    } catch (error) {
      console.error(error);
      alert('Error sending request.');
    }
  };

  return (
    // Height set to create that "Full Screen" feel without extra white space
    <div id="home" className="relative w-full h-[650px] flex items-center bg-gray-900">
      
      {/* Background Image */}
      <div 
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: 'url("https://images.unsplash.com/photo-1557804506-669a67965ba0?auto=format&fit=crop&w=1600&q=80")',
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Dark Overlay to make text readable */}
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full h-full flex flex-col md:flex-row items-center justify-between">
        
        {/* LEFT: Heading Text */}
        <div className="text-white w-full md:max-w-lg mt-12 md:mt-0">
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] drop-shadow-xl tracking-tight">
            Consultation, <br/> Design, <br/> & Marketing
          </h1>
        </div>

        {/* RIGHT: Contact Form (Blue Box) */}
        <div className="w-full max-w-[400px] mt-8 md:mt-0">
          <div className="bg-[#3b4c7a]/90 backdrop-blur-sm p-8 rounded-md border border-white/20 shadow-2xl">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white">Get a Free</h3>
              <h3 className="text-2xl font-bold text-white">Consultation</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <input 
                required
                type="text" 
                placeholder="Full Name" 
                value={formData.fullName}
                onChange={(e) => setFormData({...formData, fullName: e.target.value})}
                className="w-full px-4 py-3 rounded bg-transparent border border-white/40 text-white placeholder-gray-300 focus:outline-none focus:border-white focus:bg-white/10 transition-all text-sm" 
              />
              <input 
                required
                type="email" 
                placeholder="Enter Email Address" 
                value={formData.email}
                onChange={(e) => setFormData({...formData, email: e.target.value})}
                className="w-full px-4 py-3 rounded bg-transparent border border-white/40 text-white placeholder-gray-300 focus:outline-none focus:border-white focus:bg-white/10 transition-all text-sm" 
              />
              <input 
                required
                type="tel" 
                placeholder="Mobile Number" 
                value={formData.mobileNumber}
                onChange={(e) => setFormData({...formData, mobileNumber: e.target.value})}
                className="w-full px-4 py-3 rounded bg-transparent border border-white/40 text-white placeholder-gray-300 focus:outline-none focus:border-white focus:bg-white/10 transition-all text-sm" 
              />
              <input 
                required
                type="text" 
                placeholder="Area, City" 
                value={formData.city}
                onChange={(e) => setFormData({...formData, city: e.target.value})}
                className="w-full px-4 py-3 rounded bg-transparent border border-white/40 text-white placeholder-gray-300 focus:outline-none focus:border-white focus:bg-white/10 transition-all text-sm" 
              />
              
              <button 
                type="submit" 
                className="w-full bg-[#F97316] hover:bg-orange-600 text-white font-semibold py-3 rounded mt-2 transition-colors shadow-lg"
              >
                Get Quick Quote
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default HeroSection;