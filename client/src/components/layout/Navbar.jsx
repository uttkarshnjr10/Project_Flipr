import React from 'react';
import { Link } from 'react-router-dom'; // 1. Import Link for routing

const Navbar = () => {
  return (
    <nav className="bg-white py-4 sticky top-0 z-50 shadow-sm border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center h-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white border-2 border-blue-900 rounded-lg flex items-center justify-center text-blue-900 font-bold">
            <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" strokeWidth={2.5} stroke="currentColor" className="w-5 h-5">
              <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
            </svg>
          </div>
          <span className="text-xl font-bold text-slate-800 tracking-tight">Real Trust</span>
        </div>

        {/* Links */}
        <div className="hidden md:flex space-x-8 text-[11px] font-bold uppercase tracking-widest text-gray-500">
          {/* Internal Page Scroll Links (keep as <a> because they target IDs on the same page) */}
          <a href="#home" className="hover:text-blue-700 transition-colors">Home</a>
          <a href="#services" className="hover:text-blue-700 transition-colors">Services</a>
          <a href="#projects" className="hover:text-blue-700 transition-colors">About Projects</a>
          <a href="#testimonials" className="hover:text-blue-700 transition-colors">Testimonials</a>
          
          {/* 2. ADMIN LINK: Uses <Link> and points to "/login" to match App.js */}
          <Link to="/login" className="hover:text-blue-700 transition-colors">
            Admin
          </Link>
        </div>

        {/* Contact Button */}
        <button className="bg-[#F97316] text-white text-[11px] font-bold uppercase px-6 py-2.5 rounded hover:bg-orange-600 transition-colors shadow-sm">
          Contact
        </button>
      </div>
    </nav>
  );
};

export default Navbar;