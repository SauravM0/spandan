/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: ["class"],
  content: [
    './pages/**/*.{ts,tsx}',
    './components/**/*.{ts,tsx}',
    './app/**/*.{ts,tsx}',
    './src/**/*.{ts,tsx}',
  ],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      // Modern 8-point spacing system + new medical design tokens
      spacing: {
        '1': '4px',
        '2': '8px',
        '3': '12px',
        '4': '16px',
        '5': '20px',
        '6': '24px',
        '7': '28px',
        '8': '32px',
        '9': '36px',
        '10': '40px',
        '11': '44px',
        '12': '48px',
        '14': '56px',
        '16': '64px',
        '20': '80px',
        '24': '96px',
        '32': '128px',
        // Additional GEMINI spacing tokens
        4: '4px',
        8: '8px', 
        16: '16px',
        24: '24px',
        32: '32px'
      },
      colors: {
        // Medical-themed palette from GEMINI roadmap
        primary: '#0052CC', // Medical blue
        secondary: '#00C4FF', // Light medical blue  
        accent: '#A3E635', // Pastel green accent
        neutral: {
          100: '#F5F7FA',
          200: '#E4E7EB', 
          900: '#1F2937'
        },
        // Keep existing shadcn-ui compatible colors
        border: "rgb(var(--color-border))",
        input: "rgb(var(--color-border))",
        ring: '#A3E635', // Use accent green for focus rings
        background: '#F5F7FA', // Light neutral
        foreground: '#1F2937', // Dark neutral for text
        destructive: {
          DEFAULT: "rgb(239 68 68)",
          foreground: "rgb(255 255 255)",
        },
        muted: {
          DEFAULT: '#E4E7EB', // Medium neutral
          foreground: '#1F2937',
        },
        "clinic-accent": {
          DEFAULT: '#A3E635',
          foreground: '#1F2937',
        },
        card: {
          DEFAULT: '#FFFFFF',
          foreground: '#1F2937',
        },
      },
      borderRadius: {
        lg: "var(--radius-lg)", // 8px
        md: "var(--radius-md)", // 6px
        sm: "var(--radius-sm)", // 4px
        '4px': 'var(--radius-sm)',
        '8px': 'var(--radius-lg)',
        // Enhanced border radius for 3D cards and modern design
        xl: '1rem', // 16px for cards
        '2xl': '1.5rem', // 24px for hero elements
      },
      keyframes: {
        "accordion-down": {
          from: { height: 0 },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: 0 },
        },
        "fade-in": {
          '0%': { opacity: '0' },
          '100%': { opacity: '1'},
        },
        "slide-up": {
          '0%': { opacity: '0', transform: 'translateY(20px)' },
          '100%': { opacity: '1', transform: 'translateY(0)' },
        },
        "slide-in-left": {
          '0%': { opacity: '0', transform: 'translateX(-20px)' },
          '100%': { opacity: '1', transform: 'translateX(0)' },
        },
        "scale-up": {
          '0%': { transform: 'scale(0.9)' },
          '100%': { transform: 'scale(1)' },
        },
        "bounce-gentle": {
          '0%, 100%': { transform: 'translateY(-5%)' },
          '50%': { transform: 'translateY(0)' },
        },
        "hover-tilt": {
          '0%, 100%': { transform: 'rotate(0deg)' },
          '50%': { transform: 'rotate(1deg)' },
        },
        "photo-zoom": {
          '0%, 100%': { transform: 'scale(1)' },
          '50%': { transform: 'scale(1.05)' },
        },
        "card-flip": {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        "lottie-checkmark": {
          '0%': { opacity: '0', transform: 'scale(0.5)' },
          '100%': { opacity: '1', transform: 'scale(1)' },
        },
        "elevate": {
          '0%': { boxShadow: 'var(--shadow-soft)' },
          '100%': { boxShadow: 'var(--shadow-medium)' },
        },
        "underline-grow": {
          '0%': { transform: 'scaleX(0)' },
          '100%': { transform: 'scaleX(1)' },
        },
        "parallax": {
          '0%': { transform: 'translateY(0)' },
          '100%': { transform: 'translateY(-20%)' },
        },
        // New 3D keyframes from GEMINI roadmap
        "card-hover-3d": {
          '0%': { transform: 'scale(1) rotate(0deg)' },
          '100%': { transform: 'scale(1.03) rotate(-1deg)' },
        },
        "btn-3d-hover": {
          '0%': { transform: 'translateY(0)', boxShadow: '0 4px 6px rgba(0,0,0,0.1)' },
          '100%': { transform: 'translateY(-4px)', boxShadow: '0 8px 20px rgba(0,0,0,0.2)' },
        },
        "float-gentle": {
          '0%, 100%': { transform: 'translateY(-10px)' },
          '50%': { transform: 'translateY(10px)' },
        },
        "rotate-y-180": {
          '0%': { transform: 'rotateY(0deg)' },
          '100%': { transform: 'rotateY(180deg)' },
        },
        "perspective-tilt": {
          '0%': { transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg)' },
          '100%': { transform: 'perspective(1000px) rotateX(5deg) rotateY(5deg)' },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in var(--duration-normal) ease-out",
        "slide-up": "slide-up var(--duration-normal) ease-out",
        "slide-in-left": "slide-in-left var(--duration-normal) ease-out",
        "scale-up": "scale-up var(--duration-fast) ease-out",
        "bounce-gentle": "bounce-gentle 2s ease-in-out infinite",
        "hover-tilt": "hover-tilt var(--duration-fast) ease-in-out",
        "photo-zoom": "photo-zoom var(--duration-fast) ease-in-out",
        "card-flip": "card-flip var(--duration-slow) ease-in-out",
        "lottie-checkmark": "lottie-checkmark var(--duration-normal) ease-out",
        "elevate": "elevate var(--duration-fast) ease-in-out forwards",
        "underline-grow": "underline-grow var(--duration-fast) ease-out forwards",
        "parallax": "parallax linear forwards",
        // New 3D animations from GEMINI roadmap
        "card-hover-3d": "card-hover-3d 0.3s ease-out forwards",
        "btn-3d-hover": "btn-3d-hover 0.2s ease-out forwards", 
        "float-gentle": "float-gentle 3s ease-in-out infinite",
        "rotate-y-180": "rotate-y-180 0.6s ease-in-out",
        "perspective-tilt": "perspective-tilt 0.3s ease-out forwards",
      },
      fontFamily: {
        'sans': ['Lato', 'system-ui', 'sans-serif'],
        'body': ['Lato', 'sans-serif'],
        'serif': ['Merriweather', 'Georgia', 'serif'],
        'marathi': ['Noto Sans Devanagari', 'sans-serif'],
      },
      boxShadow: {
        'soft': 'var(--shadow-soft)',
        'medium': 'var(--shadow-medium)',
        'large': 'var(--shadow-large)',
        'subtle': '0 4px 6px rgba(0, 0, 0, 0.05)', // Adjusted for consistency
      }
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/container-queries")],
}
