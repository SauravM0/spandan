import React from 'react';
import { clsx } from 'clsx';

interface ErrorMessageProps extends React.HTMLAttributes<HTMLParagraphElement> {
  children: React.ReactNode;
  className?: string;
}

const ErrorMessage: React.FC<ErrorMessageProps> = ({ children, className, ...props }) => {
  return (
    <p className={clsx('text-sm text-destructive mt-1', className)} {...props}>
      {children}
    </p>
  );
};

export { ErrorMessage };
