import React from 'react';

export interface BaseProps {
  className?: string;
  children?: React.ReactNode;
}

export interface SectionProps extends BaseProps {
  title?: string;
  kicker?: string;
  description?: string;
}

export interface CardProps extends BaseProps {
  title: string;
  description: React.ReactNode;
}

export interface ListItemProps extends BaseProps {
  title?: string;
  content: string;
}