'use client';

import * as React from 'react';
import { useTheme } from 'next-themes';
import { RippleButton } from '@/components/ui/RippleButton';
import { Icon } from '@/components/ui/Icon';

export function ThemeToggle() {
  const { setTheme, theme } = useTheme();

  return (
    <RippleButton
      variant="ghost"
      size="md"
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      aria-label="Toggle theme"
    >
      {theme === 'light' ? (
        <Icon iconName="Moon" className="h-5 w-5" />
      ) : (
        <Icon iconName="Sun" className="h-5 w-5" />
      )}
      <span className="sr-only">Toggle theme</span>
    </RippleButton>
  );
}
