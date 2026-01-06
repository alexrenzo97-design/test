import React from 'react';

interface SectionFooterProps {
  left: string;
  right: string;
}

export const SectionFooter: React.FC<SectionFooterProps> = ({ left, right }) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center text-[#93a7d6] text-xs mt-6 gap-2 sm:gap-0 font-medium opacity-80">
      <span>{left}</span>
      <span>{right}</span>
    </div>
  );
};