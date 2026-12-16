import { useState } from 'react';

interface DestinationVisualProps {
  src: string;
  alt: string;
  className?: string;
  fallbackGradient?: string;
  eager?: boolean;
}

export function DestinationVisual({
  src,
  alt,
  className = 'w-full h-full object-cover',
  fallbackGradient = 'linear-gradient(135deg, #2d1b10 0%, #7a3e13 50%, #ffb066 100%)',
  eager = false,
}: DestinationVisualProps) {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`w-full h-full ${className}`}
        style={{ background: fallbackGradient }}
      />
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={eager ? 'eager' : 'lazy'}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
