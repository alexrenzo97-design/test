import React from 'react';
import { BaseProps } from '../../types';

export const PageContainer: React.FC<BaseProps> = ({ children, className = '' }) => {
  return (
    <section 
      className={`
        relative overflow-hidden
        bg-[radial-gradient(1200px_400px_at_10%_-10%,rgba(79,209,255,0.08),transparent),linear-gradient(180deg,#070d1b,#05080f)]
        border border-line rounded-[18px]
        p-6 md:p-10
        after:content-[''] after:absolute after:-right-[120px] after:-top-[120px] 
        after:w-[360px] after:h-[360px] after:rounded-full 
        after:bg-[radial-gradient(circle,rgba(47,107,255,0.18),transparent_60%)]
        after:pointer-events-none
        ${className}
      `}
    >
      <div className="relative z-10">
        {children}
      </div>
    </section>
  );
};