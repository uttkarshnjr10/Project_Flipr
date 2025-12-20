import React from 'react';
import { cn } from '../../utils/cn';

const Input = ({ 
  className, 
  variant = 'default', 
  type = 'text', 
  ...props 
}) => {
  const variants = {
    // Hero section
    transparent: "bg-transparent border border-white/40 text-white placeholder-gray-300 focus:border-white",
    // Newsletter
    flat: "bg-white border border-transparent text-gray-700 shadow-sm",
    // Admin/Forms
    default: "bg-white border border-gray-300 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
  };

  return (
    <input 
      type={type}
      className={cn(
        "w-full px-4 py-3 rounded outline-none text-sm transition-all",
        variants[variant],
        className
      )}
      {...props}
    />
  );
};

export default Input;