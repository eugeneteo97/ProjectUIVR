import React from 'react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'secondary' | 'accent' | 'outline' | 'ghost' | 'link';
  size?: 'default' | 'sm' | 'lg' | 'xl' | 'icon';
  loading?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ 
    className = '', 
    variant = 'default', 
    size = 'default', 
    loading, 
    leftIcon, 
    rightIcon, 
    children, 
    disabled, 
    ...props 
  }, ref) => {
    // Base classes
    let classes = 'inline-flex items-center justify-center rounded-lg text-sm font-medium transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50';
    
    // Variant classes
    switch (variant) {
      case 'default':
        classes += ' bg-gradient-to-r from-temu-orange-500 to-temu-red-500 text-white shadow-lg hover:shadow-xl hover:from-temu-orange-600 hover:to-temu-red-600 focus-visible:ring-temu-orange-500';
        break;
      case 'secondary':
        classes += ' bg-gradient-to-r from-temu-blue-500 to-temu-purple-500 text-white shadow-lg hover:shadow-xl hover:from-temu-blue-600 hover:to-temu-purple-600 focus-visible:ring-temu-blue-500';
        break;
      case 'accent':
        classes += ' bg-gradient-to-r from-temu-green-500 to-temu-blue-500 text-white shadow-lg hover:shadow-xl hover:from-temu-green-600 hover:to-temu-blue-600 focus-visible:ring-temu-green-500';
        break;
      case 'outline':
        classes += ' border-2 border-temu-orange-500 text-temu-orange-500 bg-transparent hover:bg-temu-orange-500 hover:text-white focus-visible:ring-temu-orange-500';
        break;
      case 'ghost':
        classes += ' text-temu-orange-500 hover:bg-temu-orange-50 hover:text-temu-orange-600 focus-visible:ring-temu-orange-500';
        break;
      case 'link':
        classes += ' text-temu-blue-500 underline-offset-4 hover:underline focus-visible:ring-temu-blue-500';
        break;
    }
    
    // Size classes
    switch (size) {
      case 'sm':
        classes += ' h-8 px-3 text-xs';
        break;
      case 'lg':
        classes += ' h-12 px-8 text-base';
        break;
      case 'xl':
        classes += ' h-14 px-10 text-lg';
        break;
      case 'icon':
        classes += ' h-10 w-10';
        break;
      default:
        classes += ' h-10 px-4 py-2';
        break;
    }
    
    return (
      <button
        className={`${classes} ${className}`}
        ref={ref}
        disabled={disabled || loading}
        {...props}
      >
        {loading && (
          <svg
            className="mr-2 h-4 w-4 animate-spin"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="m4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
        )}
        {!loading && leftIcon && <span className="mr-2">{leftIcon}</span>}
        {children}
        {!loading && rightIcon && <span className="ml-2">{rightIcon}</span>}
      </button>
    );
  }
);

Button.displayName = 'Button';

export { Button };