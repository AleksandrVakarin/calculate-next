import React from 'react';

interface TitleProps {
  text: string;
  className?: string;
}

export const Title: React.FC<TitleProps> = ({ text, className }) => {
  return (
    <h1 className={`
      relative px-5 top-3 font-extrabold mb-5
      text-sm uppercase
      xl:text-2xl
      lg:text-xl
      md:text-xl
      sm:text-md
      ${className || ''}
    `}>
      {text}
    </h1>
  );
};