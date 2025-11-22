import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  className?: string;
}

export const Input: React.FC<InputProps> = ({ 
  className,
  ...props 
}) => {
  return (
    <input
      {...props}
      className={`
        w-full px-3 py-2 border border-gray-300 rounded-md
        focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent
        disabled:bg-gray-100 disabled:cursor-not-allowed
        dark:bg-gray-700 dark:border-gray-600 dark:text-white
        dark:focus:ring-blue-400 dark:disabled:bg-gray-800
        transition-colors duration-200
        ${className || ''}
      `}
    />
  );
};