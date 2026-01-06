import React from 'react';
import { ListItemProps } from '../../types';

export const ListItem: React.FC<ListItemProps> = ({ title, content }) => {
  return (
    <div className="flex items-start gap-3 p-3.5 md:p-4 border border-line rounded-[14px] bg-[linear-gradient(180deg,#0c1528,#0a1020)]">
      <span className="shrink-0 w-2 h-2 rounded-full bg-blue mt-[7px]"></span>
      <div>
        {title && <strong className="block text-ink font-semibold mb-1.5">{title}</strong>}
        <span className="block text-muted text-sm leading-relaxed">
          {content}
        </span>
      </div>
    </div>
  );
};