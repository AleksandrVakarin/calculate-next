import React from 'react'

interface Props {
  title?: string;
  endAdornment?: React.ReactNode;
  className?: string;
  contentClassName?: string;
}

export const WhiteBlock: React.FC<React.PropsWithChildren<Props>> = ({
  title,
  endAdornment,
  className,
  contentClassName,
  children,
}) => {
  return (
    <div className='dark:bg-gray-900 rounded-3xl'>
      {title && (
        <div className="flex items-center justify-between p-5 px-7 border-b border-gray-100">
          <title>{endAdornment}</title>
        </div>
      )}

      <div className='px-5 py-4'>{children}</div>
    </div>
  );
};