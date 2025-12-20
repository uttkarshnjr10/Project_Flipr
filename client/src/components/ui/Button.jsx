import React from 'react';
import { cn } from '../../utils/cn';

const Button = ({ 
  children, 
  className, 
  variant = 'primary', 
  type = 'button', 
  ...props 
}) => {
  const variants = {
    // orange button in Hero and Projects
    primary: "bg-[#F97316] hover:bg-orange-600 text-white shadow-lg",
    // blue button in Admin and Newsletter
    secondary: "bg-blue-600 hover:bg-blue-700 text-white shadow-sm",
    // white/outline button in  About Us
    outline: "bg-white border border-blue-200 text-blue-500 hover:bg-blue-50 shadow-sm uppercase tracking-widest",
    // white button in Newsletter CTA
    white: "bg-white text-blue-600 hover:bg-gray-100 shadow-lg uppercase tracking-widest"
  };

  return (
    <button 
      type={type}
      className={cn(
        "py-3 px-6 rounded font-bold transition-colors disabled:opacity-50 disabled:cursor-not-allowed",
        variants[variant],
        className
      )}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;