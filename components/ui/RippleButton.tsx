'use client'

import React, { useState, useRef } from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface RippleButtonProps extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 
  'onDrag' | 'onDragStart' | 'onDragEnd' | 'onAnimationStart' | 'onAnimationEnd' | 'onTransitionEnd'> {
  variant?: 'primary' | 'secondary' | 'tertiary' | 'outline' | 'ghost' | 'destructive'
  size?: 'sm' | 'md' | 'lg' | 'xl'
  loading?: boolean
}

const RippleButton = React.forwardRef<HTMLButtonElement, RippleButtonProps>(
  (
    {
      variant = 'primary',
      size = 'md',
      loading = false,
      className,
      children,
      disabled,
      onClick,
      ...props
    },
    ref
  ) => {
    const [ripples, setRipples] = useState<Array<{ id: number; x: number; y: number }>>([])
    const buttonRef = useRef<HTMLButtonElement | null>(null)

    const baseClasses = 'relative inline-flex items-center justify-center font-medium transition-all duration-200 focus-ring disabled:opacity-50 disabled:cursor-not-allowed overflow-hidden'
    
    const variantClasses = {
      primary: 'bg-primary text-white shadow-md hover:bg-primary/90 hover:shadow-lg hover:scale-105',
      secondary: 'bg-secondary text-white shadow-md hover:bg-secondary/90 hover:shadow-lg hover:scale-105',
      tertiary: 'border border-accent text-accent bg-transparent hover:bg-accent hover:text-white',
      outline: 'border border-primary text-primary bg-transparent hover:bg-primary hover:text-white',
      ghost: 'text-primary hover:bg-primary/10 hover:text-primary',
      destructive: 'bg-red-500 text-white shadow-md hover:bg-red-600 hover:shadow-lg'
    }
    
    const sizeClasses = {
      sm: 'px-3 py-2 text-sm rounded-lg',
      md: 'px-4 py-2 text-base rounded-lg',
      lg: 'px-6 py-3 text-lg rounded-lg',
      xl: 'px-8 py-4 text-xl rounded-lg'
    }

    const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
      if (disabled || loading) return

      const button = buttonRef.current
      if (!button) return

      const rect = button.getBoundingClientRect()
      const x = e.clientX - rect.left
      const y = e.clientY - rect.top

      const newRipple = { id: Date.now(), x, y }
      setRipples(prev => [...prev, newRipple])

      // Remove ripple after animation
      setTimeout(() => {
        setRipples(prev => prev.filter(ripple => ripple.id !== newRipple.id))
      }, 600)

      if (onClick) {
        onClick(e)
      }
    }

    return (
      <motion.button
        ref={(node) => {
          if (buttonRef) {
            buttonRef.current = node
          }
          if (typeof ref === 'function') {
            ref(node)
          } else if (ref) {
            ref.current = node
          }
        }}
        className={clsx(
          baseClasses,
          variantClasses[variant],
          sizeClasses[size],
          className,
          (disabled || loading) && 'opacity-50 cursor-not-allowed'
        )}
        onClick={handleClick}
        disabled={disabled || loading}
        whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
        whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
        transition={{ type: "spring", stiffness: 400, damping: 17 }}
        {...props}
      >
        {/* Ripple Effects */}
        {ripples.map((ripple) => (
          <motion.span
            key={ripple.id}
            className="absolute bg-white/30 rounded-full pointer-events-none"
            style={{
              left: ripple.x,
              top: ripple.y,
            }}
            initial={{
              width: 0,
              height: 0,
              x: '-50%',
              y: '-50%',
              opacity: 1,
            }}
            animate={{
              width: 200,
              height: 200,
              opacity: 0,
            }}
            transition={{
              duration: 0.6,
              ease: "easeOut"
            }}
          />
        ))}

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
      </motion.button>
    )
  }
)

RippleButton.displayName = 'RippleButton'

export { RippleButton }
