import React, { useState } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../api/endpoints';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

const Hero = () => {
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

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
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
        <div className="absolute inset-0 bg-black/40"></div>
      </div>
      
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full h-full flex flex-col md:flex-row items-center justify-between">
        <div className="text-white w-full md:max-w-lg mt-12 md:mt-0">
          <h1 className="text-5xl md:text-6xl font-bold leading-[1.1] drop-shadow-xl tracking-tight">
            Consultation, <br/> Design, <br/> & Marketing
          </h1>
        </div>

        <div className="w-full max-w-[400px] mt-8 md:mt-0">
          <div className="bg-[#3b4c7a]/90 backdrop-blur-sm p-8 rounded-md border border-white/20 shadow-2xl">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white">Get a Free</h3>
              <h3 className="text-2xl font-bold text-white">Consultation</h3>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <Input 
                required 
                name="fullName"
                placeholder="Full Name" 
                variant="transparent"
                value={formData.fullName} 
                onChange={handleChange} 
              />
              <Input 
                required 
                type="email" 
                name="email"
                placeholder="Enter Email Address" 
                variant="transparent"
                value={formData.email} 
                onChange={handleChange} 
              />
              <Input 
                required 
                type="tel" 
                name="mobileNumber"
                placeholder="Mobile Number" 
                variant="transparent"
                value={formData.mobileNumber} 
                onChange={handleChange} 
              />
              <Input 
                required 
                name="city"
                placeholder="Area, City" 
                variant="transparent"
                value={formData.city} 
                onChange={handleChange} 
              />
              
              <Button type="submit" variant="primary" className="w-full mt-2">
                Get Quick Quote
              </Button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Hero;