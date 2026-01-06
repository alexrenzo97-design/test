import React from 'react';
import { BaseProps } from '../../types';

export const Badge: React.FC<BaseProps> = ({ children, className = '' }) => {
  return (
    <div className={`
      text-[11px] md:text-xs tracking-[0.14em] text-[#bcd1ff] uppercase
      border border-line px-3.5 py-2.5 rounded-full
      whitespace-nowrap
      ${className}
    `}>
      {children}
    </div>
  );
};