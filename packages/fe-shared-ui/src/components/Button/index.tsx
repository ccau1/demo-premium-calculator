import React from 'react';
import './index.css';

export interface ButtonProps {
  title: string;
  onPress?: () => void;
  disabled?: boolean;
  variant?: 'primary' | 'secondary';
}

export const Button: React.FC<ButtonProps> = ({ title, onPress, disabled, variant = 'primary' }) => {
  const classNames = ['demo-button', `demo-button--${variant}`];
  if (disabled) {
    classNames.push('demo-button--disabled');
  }
  return (
    <button
      onClick={onPress}
      disabled={disabled}
      className={classNames.join(' ')}
    >
      {title}
    </button>
  );
};
