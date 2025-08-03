'use client'

import React from 'react'
import { motion } from 'framer-motion'
import { clsx } from 'clsx'

interface CardProps {
  children: React.ReactNode
  className?: string
  hover?: boolean
  padding?: 'sm' | 'md' | 'lg' | 'xl'
  shadow?: 'none' | 'soft' | 'medium' | 'large'
  onClick?: () => void
}

const Card: React.FC<CardProps> = ({
  children,
  className,
  hover = false,
  padding = 'md',
  shadow = 'soft',
  onClick
}) => {
const baseClasses = 'bg-white rounded-xl transition-all duration-300'
  
  const paddingClasses = {
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
    xl: 'p-10'
  }
  
  const shadowClasses = {
    none: '',
    soft: 'shadow-soft',
    medium: 'shadow-medium',
    large: 'shadow-large'
  }

  return (
    <motion.div
      whileHover={hover ? { scale: 1.05 } : {}}
      transition={hover ? { type: "spring", stiffness: 300, damping: 20 } : {}}
      className={clsx(
        baseClasses,
        paddingClasses[padding],
      shadowClasses[shadow],
      hover && 'cursor-pointer hover:shadow-md hover:scale-105 transition-all duration-200', // Ensure shadow-medium is applied on hover
      className
      )}
      onClick={onClick}
    >
      {children}
    </motion.div>
  )
}

export { Card }
