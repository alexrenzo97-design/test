import React from 'react';
import { BaseProps } from '../../types';

interface ButtonProps extends BaseProps {
  variant?: 'green' | 'purple' | 'outline' | 'light-green';
  href?: string;
  onClick?: () => void;
}

export const Button: React.FC<ButtonProps> = ({ children, className = '', variant = 'green', href, onClick }) => {
  const baseStyles = "inline-flex items-center justify-center px-8 py-4 rounded-xl font-bold text-base transition-all duration-200 transform hover:-translate-y-0.5";
  
  const variants = {
    green: "bg-alchemy-green text-white shadow-lg shadow-green-200 hover:bg-alchemy-greenHover hover:shadow-green-300",
    purple: "bg-alchemy-purple text-white shadow-lg shadow-purple-200 hover:bg-alchemy-purpleHover hover:shadow-purple-300",
    outline: "border-2 border-alchemy-dark text-alchemy-dark hover:bg-alchemy-dark hover:text-white",
    "light-green": "bg-[#D1F2EB] text-alchemy-green hover:bg-[#bfeadd]" // For the 'Learn More' buttons in screenshots
  };

  const Component = href ? 'a' : 'button';
  
  return (
    // @ts-ignore
    <Component 
      href={href}
      onClick={onClick}
      className={`${baseStyles} ${variants[variant]} ${className}`}
    >
      {children}
    </Component>
  );
};