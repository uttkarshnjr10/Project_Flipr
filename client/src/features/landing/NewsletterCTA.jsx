import React, { useState } from 'react';
import { Facebook, Twitter, Instagram, Home, Globe } from 'lucide-react';

import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../api/endpoints';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';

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
      {/*  HERO CTA  */}
      <section
        className="relative py-32 bg-fixed bg-center bg-cover bg-no-repeat flex items-center justify-center"
        style={{
          backgroundImage:
            'url("https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=1600&q=80")',
          height: '500px',
        }}
      >
        <div className="absolute inset-0 bg-black/50" />

        <div className="relative z-10 text-center max-w-4xl px-4">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 leading-snug drop-shadow-lg">
            Learn how we list, stage,
            <br />
            and design homes to sell faster.
          </h2>

          <button className="bg-white text-blue-600 font-bold text-sm px-10 py-3.5 rounded shadow-lg hover:bg-gray-100 uppercase tracking-widest">
            Learn More
          </button>
        </div>
      </section>
         {/* NEWSLETTER BAR */}
              <section className="bg-blue-600 py-8">
                <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
                  
                  {/* Links */}
                  <div className="flex items-center gap-8 text-white text-sm font-medium">
                    <a href="#home">Home</a>
                    <a href="#services">Services</a>
                    <a href="#projects">Projects</a>
                    <a href="#testimonials">Testimonials</a>
                    <a href="#contact">Contact</a>
                  </div>

            {/* Subscribe */}
            <div className="flex items-center gap-4">
              <span className="text-white text-sm font-medium whitespace-nowrap">
                Subscribe Us
              </span>

              <form
                onSubmit={handleSubscribe}
                className="flex items-center border border-white/60 rounded-md overflow-hidden"
              >
                <Input
                  type="email"
                  placeholder="Enter Email Address"
                  variant="flat"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="
                    bg-blue-600
                    text-white
                    placeholder:text-white/70
                    border-none
                    rounded-none
                    px-4
                    py-2.5
                    text-sm
                    w-64
                  "
                />

                <Button
                  type="submit"
                  variant="secondary"
                  className="
                    bg-white
                    text-blue-600
                    font-medium
                    px-5
                    py-2.5
                    text-sm
                    rounded-none
                    hover:bg-gray-100
                  "
                >
                  Subscribe
                </Button>
              </form>
            </div>

          </div>
        </section>

      {/* FOOTER  */}
      <footer className="bg-[#1F2937] text-white py-8 border-t border-gray-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-6">
          {/* Copyright */}
          <div className="flex flex-col items-center md:items-start gap-2 order-3 md:order-1">
            <span className="text-[10px] text-gray-400 uppercase tracking-widest">
              All Rights Reserved 2023
            </span>
          </div>

          {/* Brand */}
          <div className="flex items-center gap-2 order-1 md:order-2">
            <div className="w-6 h-6 bg-blue-600 rounded-lg flex items-center justify-center">
              <Home size={14} strokeWidth={2.5} />
            </div>
            <span className="font-bold text-lg tracking-tight">
              Real Trust
            </span>
          </div>

          {/* Social */}
          <div className="flex space-x-3 order-2 md:order-3">
            <Twitter size={16} />
            <Facebook size={16} />
            <Globe size={16} />
            <Instagram size={16} />
          </div>
        </div>
      </footer>
    </>
  );
};

export default NewsletterCTA;
