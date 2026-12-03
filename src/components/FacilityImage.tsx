import React, { useState } from 'react';
import { Compass } from 'lucide-react';

interface FacilityImageProps {
  src: string;
  alt: string;
  fallbackTitle: string;
  className?: string;
  loading?: 'lazy' | 'eager';
}

export const FacilityImage: React.FC<FacilityImageProps> = ({
  src,
  alt,
  fallbackTitle,
  className = '',
  loading = 'lazy',
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex h-full w-full flex-col items-center justify-center gap-3 bg-gradient-to-br from-[#0b1d35] via-[#132d4d] to-[#071629] p-6 text-center ${className}`}
      >
        <Compass className="h-7 w-7 text-[#d7b56d]" strokeWidth={1.6} />
        <span className="text-sm font-semibold tracking-wide text-white/90">
          {fallbackTitle}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
