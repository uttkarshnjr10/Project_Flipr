import React from 'react';

const FeatureCard = ({ icon: Icon, title, description }) => {
  return (
    <div className="flex flex-col items-center group">
      <div className="w-24 h-24 rounded-full bg-white border border-gray-100 shadow-sm flex items-center justify-center mb-6 text-blue-600 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
        <Icon size={40} strokeWidth={1.5} />
      </div>
      <h4 className="text-xl font-bold text-blue-600 mb-4">{title}</h4>
      <p className="text-gray-500 text-sm leading-relaxed max-w-xs text-center">
        {description}
      </p>
    </div>
  );
};

export default FeatureCard;