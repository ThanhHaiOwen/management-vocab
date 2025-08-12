'use client';

import { useEffect, useState } from 'react';

interface ClientDateProps {
  className?: string;
  format?: Intl.DateTimeFormatOptions;
}

export default function ClientDate({ className, format }: ClientDateProps) {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  if (!mounted) {
    // Return a placeholder during SSR
    return <span className={className}>Loading...</span>;
  }

  const defaultFormat: Intl.DateTimeFormatOptions = {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  };

  return (
    <span className={className}>
      {new Date().toLocaleDateString('vi-VN', format || defaultFormat)}
    </span>
  );
}
