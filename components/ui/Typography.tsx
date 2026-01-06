import React from 'react';
import { BaseProps } from '../../types';

export const H1: React.FC<BaseProps> = ({ children, className = '' }) => (
  <h1 className={`font-display text-4xl md:text-5xl lg:text-6xl font-bold text-alchemy-dark leading-tight tracking-tight ${className}`}>
    {children}
  </h1>
);

export const H2: React.FC<BaseProps> = ({ children, className = '' }) => (
  <h2 className={`font-display text-3xl md:text-4xl font-bold text-alchemy-dark mb-4 ${className}`}>
    {children}
  </h2>
);

export const H3: React.FC<BaseProps> = ({ children, className = '' }) => (
  <h3 className={`font-display text-xl md:text-2xl font-semibold text-alchemy-dark mb-3 ${className}`}>
    {children}
  </h3>
);

export const Kicker: React.FC<BaseProps> = ({ children, className = '' }) => (
  <div className={`inline-block px-4 py-1.5 rounded-full bg-alchemy-purple/10 text-alchemy-purple font-semibold text-sm mb-6 ${className}`}>
    {children}
  </div>
);

export const Paragraph: React.FC<BaseProps> = ({ children, className = '' }) => (
  <p className={`text-alchemy-text text-base md:text-lg leading-relaxed ${className}`}>
    {children}
  </p>
);

export const Rule: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`h-px w-full bg-gray-200 my-8 ${className}`} />
);