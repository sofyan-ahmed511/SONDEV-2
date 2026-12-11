import React from 'react';

interface HairlineProps {
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  variant?: 'subtle' | 'faded' | 'accent-blue' | 'accent-sky';
}

export function Hairline({
  className = '',
  orientation = 'horizontal',
  variant = 'subtle',
}: HairlineProps) {
  const isHorizontal = orientation === 'horizontal';

  const variantStyles = {
    subtle: 'bg-[#D6E4FA]',
    faded: isHorizontal
      ? 'bg-gradient-to-r from-transparent via-[#B8D2FA] to-transparent'
      : 'bg-gradient-to-b from-transparent via-[#B8D2FA] to-transparent',
    'accent-blue': isHorizontal
      ? 'bg-gradient-to-r from-transparent via-[#0066FF]/40 to-transparent'
      : 'bg-gradient-to-b from-transparent via-[#0066FF]/40 to-transparent',
    'accent-sky': isHorizontal
      ? 'bg-gradient-to-r from-transparent via-[#0EA5E9]/40 to-transparent'
      : 'bg-gradient-to-b from-transparent via-[#0EA5E9]/40 to-transparent',
  }[variant];

  if (isHorizontal) {
    return (
      <div
        className={`w-full h-[1px] ${variantStyles} ${className}`}
        aria-hidden="true"
      />
    );
  }

  return (
    <div
      className={`h-full w-[1px] ${variantStyles} ${className}`}
      aria-hidden="true"
    />
  );
}
