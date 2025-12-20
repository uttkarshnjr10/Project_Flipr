import React from 'react';
import { cn } from '../../utils/cn'; 

const SectionHeading = ({ title, subtitle, center = false, className }) => {
  return (
    <div className={cn("mb-8", center && "text-center", className)}>
      <h2 className="text-3xl md:text-4xl font-bold text-blue-600 mb-4">
        {title}
      </h2>
      {subtitle && (
        <p className="text-gray-500 leading-relaxed max-w-lg mx-auto lg:mx-0">
          {subtitle}
        </p>
      )}
      <div className={cn(
        "h-1 w-24 bg-blue-500 rounded-full mt-4", 
        center ? "mx-auto" : ""
      )} />
    </div>
  );
};

export default SectionHeading;