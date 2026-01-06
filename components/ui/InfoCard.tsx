import React from 'react';
import { CardProps } from '../../types';

export const InfoCard: React.FC<CardProps> = ({ title, description, className = '' }) => {
  return (
    <div className={`
      bg-[linear-gradient(180deg,#0b1220,#0a1020)]
      border border-line rounded-2xl
      p-5
      flex flex-col justify-between
      ${className}
    `}>
      <strong className="text-[#dbe6ff] block mb-2 font-semibold">{title}</strong>
      <div className="text-muted text-sm md:text-base leading-relaxed">
        {description}
      </div>
    </div>
  );
};