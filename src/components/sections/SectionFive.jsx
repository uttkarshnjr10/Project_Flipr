import React, { useEffect, useState } from 'react';
import httpClient from '../../api/httpClient';
import { ENDPOINTS } from '../../utils/constants';

const SectionFive = () => {
  const [clients, setClients] = useState([]);

  // Fetch logic matched with your backend API definition
  useEffect(() => {
    const fetchClients = async () => {
      try {
        const response = await httpClient.get(ENDPOINTS.CLIENTS);
        // Adjust based on actual API response structure (e.g., response.data.data or just response.data)
        const data = response.data.data || response.data;
        if (Array.isArray(data)) {
            setClients(data);
        }
      } catch (error) {
        console.error("Failed to fetch clients", error);
      }
    };
    fetchClients();
  }, []);

  // Fallback Static Data (Matches the 5 specific people in the screenshot exactly)
  const dummyClients = [
    { id: 1, name: "Rowhan Smith", designation: "CEO, Foreclosure", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://randomuser.me/api/portraits/men/32.jpg" },
    { id: 2, name: "Shipra Kayak", designation: "Brand Designer", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://randomuser.me/api/portraits/women/44.jpg" },
    { id: 3, name: "John Lepore", designation: "CEO, Foreclosure", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://randomuser.me/api/portraits/men/22.jpg" },
    { id: 4, name: "Marry Freeman", designation: "Marketing Manager at Mixit", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://randomuser.me/api/portraits/women/68.jpg" },
    { id: 5, name: "Lucy", designation: "Sales Rep at Alibaba", description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.", image: "https://randomuser.me/api/portraits/women/12.jpg" },
  ];

  const displayClients = clients.length > 0 ? clients : dummyClients;

  return (
    <section className="relative bg-white py-24 overflow-hidden">
      
      {/* --- BACKGROUND WATERMARKS --- */}
      {/* Large Faint Text "ial" on the left */}
      <div className="absolute top-20 -left-10 text-gray-100 text-[250px] font-black leading-none select-none pointer-events-none opacity-60">
        ial
      </div>
      
      {/* Blue Dot (Top Left) */}
      <div className="absolute top-32 left-40 w-3 h-3 bg-blue-500 rounded-full opacity-80"></div>
      
      {/* Orange Dot (Near "ial") */}
      <div className="absolute top-1/2 left-20 w-3 h-3 bg-orange-500 rounded-full opacity-80"></div>

      {/* Faint Grid Pattern (Bottom Right) */}
      <div className="absolute bottom-10 right-10 opacity-20 pointer-events-none">
          <div className="grid grid-cols-6 gap-2">
             {[...Array(24)].map((_, i) => (
                 <div key={i} className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
             ))}
          </div>
      </div>


      {/* --- MAIN CONTENT --- */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center mb-24">
             <h2 className="text-3xl font-bold text-blue-700">Happy Clients</h2>
        </div>

        {/* 5 Column Grid with floating avatars */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-8">
            {displayClients.map((client, index) => (
                // Card Container with top margin for the floating head
                <div key={index} className="bg-white p-6 pt-12 rounded-xl shadow-[0_4px_20px_rgb(0,0,0,0.06)] relative mt-10 text-center border border-gray-50">
                    
                    {/* Floating Avatar (Absolute positioned half-out) */}
                    <div className="absolute -top-8 left-1/2 transform -translate-x-1/2">
                        <img 
                            src={client.image} 
                            alt={client.name} 
                            className="w-16 h-16 rounded-full border-4 border-white shadow-md object-cover" 
                        />
                    </div>

                    {/* Quote Text */}
                    <p className="text-gray-400 text-[11px] italic mb-8 leading-relaxed">
                        "{client.description}"
                    </p>

                    {/* Footer: Name & Designation */}
                    <div className="text-left border-t border-gray-100 pt-4">
                        <h4 className="text-blue-600 font-bold text-sm">{client.name}</h4>
                        <span className="text-[10px] text-gray-400 block mt-0.5 uppercase tracking-wider">{client.designation}</span>
                    </div>
                </div>
            ))}
        </div>

      </div>
    </section>
  );
};
export default SectionFive;