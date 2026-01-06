import React from 'react';

interface SphereProps {
  className?: string;
  size?: string;
  gradient?: string;
  delay?: boolean;
}

export const Sphere: React.FC<SphereProps> = ({ 
  className = '', 
  size = 'w-24 h-24', 
  gradient = 'bg-gradient-to-br from-blue-300 to-purple-500',
  delay = false
}) => {
  return (
    <div className={`absolute rounded-full shadow-2xl opacity-80 backdrop-blur-sm ${size} ${gradient} ${delay ? 'animate-float-delayed' : 'animate-float'} ${className}`}>
      <div className="absolute inset-0 rounded-full bg-white/20 blur-sm"></div>
      <div className="absolute top-2 left-4 w-1/3 h-1/3 bg-white/40 rounded-full blur-md"></div>
    </div>
  );
};