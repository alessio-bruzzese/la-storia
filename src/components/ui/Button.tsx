import React from 'react';
import { Link } from 'react-router-dom';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  href?: string;
  to?: string;
  onClick?: () => void;
  type?: 'button' | 'submit' | 'reset';
  disabled?: boolean;
}

const Button = ({
  children,
  variant = 'primary',
  size = 'md',
  className = '',
  href,
  to,
  onClick,
  type = 'button',
  disabled = false,
}: ButtonProps) => {
  // Common styles based on variant and size
  const variantStyles = {
    primary: 'bg-red-700 text-white hover:bg-red-800 active:bg-red-900',
    secondary: 'bg-gray-100 text-gray-800 hover:bg-gray-200 active:bg-gray-300',
    outline: 'bg-transparent border border-red-700 text-red-700 hover:bg-red-50 active:bg-red-100',
  };

  const sizeStyles = {
    sm: 'text-sm py-1 px-3',
    md: 'py-2 px-5',
    lg: 'text-lg py-3 px-7',
  };

  const buttonStyles = `inline-flex items-center justify-center font-medium rounded-full transition-colors duration-200 ${
    variantStyles[variant]
  } ${sizeStyles[size]} ${disabled ? 'opacity-60 cursor-not-allowed' : ''} ${className}`;

  // Render as a Link component if "to" prop is provided
  if (to) {
    return (
      <Link to={to} className={buttonStyles}>
        {children}
      </Link>
    );
  }

  // Render as an anchor tag if "href" prop is provided
  if (href) {
    return (
      <a 
        href={href} 
        className={buttonStyles}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noopener noreferrer' : undefined}
      >
        {children}
      </a>
    );
  }

  // Otherwise render as a button
  return (
    <button
      type={type}
      className={buttonStyles}
      onClick={onClick}
      disabled={disabled}
    >
      {children}
    </button>
  );
};

export default Button;