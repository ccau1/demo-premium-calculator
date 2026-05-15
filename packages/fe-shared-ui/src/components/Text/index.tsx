import React from 'react';
import './index.css';

export interface TextProps {
  children: React.ReactNode;
  style?: React.CSSProperties;
  variant?: 'body' | 'heading' | 'caption';
}

export const Text: React.FC<TextProps> = ({ children, style, variant = 'body' }) => {
  return (
    <span className={`demo-text demo-text--${variant}`} style={style}>
      {children}
    </span>
  );
};
