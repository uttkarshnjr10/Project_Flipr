import React from 'react';

const OrbitImages = () => {
  return (
    // Increased container height to fit the larger, spread-out circles
    <div className="relative h-[600px] w-full flex items-center justify-center">
      
      {/* --- Watermark Rings (Scaled Up) --- */}
      <div className="absolute w-[700px] h-[700px] rounded-fullYB border border-blue-100 opacity-30 pointer-events-none" />
      <div className="absolute w-[550px] h-[550px] rounded-full border border-blue-100 opacity-40 pointer-events-none" />
      <div className="absolute w-[400px] h-[400px] rounded-full border border-blue-100 opacity-50 pointer-events-none" />

      {/* --- Center Image (Main) --- */}
      {/* Increased size: w-80 h-80 (320px) */}
      <div className="relative z-20 w-80 h-80 rounded-full border-8 border-white shadow-xl overflow-hidden bg-gray-100">
        <img
          src="https://img.freepik.com/free-photo/real-estate-agent-holding-house-model_23-2147764192.jpg"
          alt="Realtor"
          className="w-full h-full object-cover"
        />
      </div>

      {/* --- Top-Right Orbit Image --- */}
      {/* Increased size: w-48 (192px) | Distance: 290px to prevent overlap */}
      <div
        className="absolute z-30 w-48 h-48 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100"
        style={{ 
          transform: 'rotate(35deg) translate(290px) rotate(-35deg)' 
        }}
      >
        <img
          src="https://img.freepik.com/free-photo/happy-couple-getting-keys-new-home_23-2148019572.jpg"
          alt="Happy Couple"
          className="w-full h-full object-cover"
        />
      </div>

      {/* --- Bottom-Right Orbit Image --- */}
      {/* Increased size: w-52 (208px) | Distance: 310px to prevent overlap */}
      <div
        className="absolute z-30 w-52 h-52 rounded-full border-4 border-white shadow-lg overflow-hidden bg-gray-100"
        style={{ 
          transform: 'rotate(-35deg) translate(310px) rotate(35deg)' 
        }}
      >
        <img
          src="https://img.freepik.com/free-photo/young-man-holding-house-cutout_23-2148019623.jpg"
          alt="Happy Client"
          className="w-full h-full object-cover"
        />
      </div>

      {/* Decorative Dots  */}
      <div
        className="absolute w-5 h-5 bg-blue-600 rounded-full"
        style={{ transform: 'rotate(120deg) translate(340px)' }}
      />
      <div
        className="absolute w-4 h-4 bg-orange-500 rounded-full"
        style={{ transform: 'rotate(-120deg) translate(340px)' }}
      />
    </div>
  );
};

export default OrbitImages;