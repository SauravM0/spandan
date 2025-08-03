'use client'

import React from 'react'
import { clsx } from 'clsx'
import { Slot } from '@radix-ui/react-slot'

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
  asChild?: boolean
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      asChild = false,
      className,
      children,
      disabled,
      ...props
    },
    ref
  ) => {
    const baseClasses = 'inline-flex items-center justify-center font-medium transition-all duration-200 focus-ring disabled:opacity-50 disabled:cursor-not-allowed'
    
    const variantClasses = {
      primary: 'bg-primary text-white shadow-sm hover:bg-primary/90 hover:shadow-md',
      secondary: 'border border-secondary text-secondary hover:bg-secondary/10',
      tertiary: 'border border-accent text-accent bg-transparent hover:bg-accent hover:text-white',
      outline: 'border border-primary text-primary bg-transparent hover:bg-primary hover:text-primary-foreground',
      ghost: 'text-primary hover:bg-primary/10 hover:text-primary',
      destructive: 'bg-destructive text-destructive-foreground shadow-soft hover:bg-destructive/90 hover:shadow-medium'
    }
    
    const sizeClasses = {
      sm: 'px-4 py-2 text-sm rounded-md',
      md: 'px-6 py-2 text-base rounded-md',
      lg: 'px-6 py-3 text-lg rounded-md',
      xl: 'px-8 py-4 text-xl rounded-md'
    }

    const Comp = asChild ? Slot : 'button'

    return (
      <Comp
        className={clsx(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className,
          (disabled || loading) && 'opacity-50 cursor-not-allowed'
        )}
        ref={ref}
        aria-disabled={disabled || loading}
        {...props}
      >
        {loading ? (
          <>
            <svg
              className="animate-spin -ml-1 mr-2 h-4 w-4"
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
              ></circle>
              <path
                className="opacity-75"
                fill="currentColor"
                d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
              ></path>
            </svg>
            {children}
          </>
        ) : (
          children
        )}
      </Comp>
    )
  }
)

Button.displayName = 'Button'

export { Button }
