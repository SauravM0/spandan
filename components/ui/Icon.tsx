'use client'

import React from 'react'
import { LucideIcon, Moon, Sun, ArrowUp, TestTube, Heart, Microscope, Activity, CheckCircle, Clock, Users, MapPin, Phone, Mail, CreditCard, Shield, Calendar, FileText, Star, Building, Camera, User, Check } from 'lucide-react';
import { clsx } from 'clsx';

interface IconProps {
  iconName: string;
  size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl' | '2xl';
  color?: 'primary' | 'secondary' | 'accent' | 'neutral' | 'dark' | 'white';
  className?: string;
  animate?: boolean;
}

const iconMap: { [key: string]: LucideIcon } = {
  Moon,
  Sun,
  ArrowUp,
  TestTube,
  Heart,
  Microscope,
  Activity,
  CheckCircle,
  Clock,
  Users,
  MapPin,
  Phone,
  Mail,
  CreditCard,
  Shield,
  Calendar,
  FileText,
  Star,
  Building,
  Camera,
  User,
  Check,
};

const Icon: React.FC<IconProps> = ({
  iconName,
  size = 'md',
  color = 'primary',
  className,
  animate = false,
}) => {
  const IconComponent = iconMap[iconName];

  if (!IconComponent) {
    console.warn(`Icon with name "${iconName}" not found.`);
    return null; // Or a fallback icon
  }

  const sizeClasses = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6',
    xl: 'w-8 h-8',
    '2xl': 'w-10 h-10',
  };
  
  const colorClasses = {
    primary: 'text-primary',
    secondary: 'text-secondary',
    accent: 'text-accent',
    neutral: 'text-neutral',
    dark: 'text-foreground', // Using foreground for dark text
    white: 'text-white',
  };

  return (
    <IconComponent
      className={clsx(
        sizeClasses[size],
        colorClasses[color],
        animate && 'transition-transform duration-200 hover:scale-110',
        className
      )}
    />
  );
};

export { Icon };
