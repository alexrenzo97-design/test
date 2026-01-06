import React from 'react';
import { BaseProps } from '../../types';

export const Card: React.FC<BaseProps> = ({ children, className = '' }) => {
  return (
    <div className={`
      bg-white rounded-3xl p-6 md:p-8 
      shadow-card hover:shadow-lg transition-shadow duration-300
      ${className}
    `}>
      {children}
    </div>
  );
};