import React, { ReactNode } from 'react';
import './index.css';

export interface CardProps {
  children: ReactNode;
  style?: React.CSSProperties;
}

export const Card: React.FC<CardProps> = ({ children, style }) => {
  return (
    <div className="demo-card" style={style}>
      {children}
    </div>
  );
};
