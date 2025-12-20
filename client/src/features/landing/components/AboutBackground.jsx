import React from 'react';

const AboutBackground = () => {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none">
      {/* --- Large Faint Blue Circle (Left) --- */}
      <div className="absolute top-1/3 -left-20 w-96 h-96 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70" />
      
      {/* --- Small Faint Blue Circle (Right) --- */}
      <div className="absolute top-20 right-0 w-72 h-72 bg-blue-50 rounded-full mix-blend-multiply filter blur-3xl opacity-70" />

      {/* --- Dotted Grid Pattern (Top Right) --- */}
      <div className="absolute top-10 right-10 opacity-20">
        <div className="grid grid-cols-6 gap-2">
           {[...Array(24)].map((_, i) => (
               <div key={i} className="w-1.5 h-1.5 bg-gray-300 rounded-full"></div>
           ))}
        </div>
      </div>

      {/* --- Chevron Arrows (Watermarks) --- */}
      {/* Changed text-gray-100 to text-gray-200 to ensure visibility */}
      <div className="absolute top-1/4 left-10 text-gray-200 text-9xl font-bold opacity-40 select-none font-sans">
          &lt;
      </div>
      <div className="absolute bottom-1/4 right-10 text-gray-200 text-9xl font-bold opacity-40 select-none font-sans">
          &gt;
      </div>
    </div>
  );
};

export default AboutBackground;