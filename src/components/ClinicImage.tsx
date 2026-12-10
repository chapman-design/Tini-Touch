import { useState } from 'react';

interface ClinicImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export function ClinicImage({
  src,
  alt,
  className = '',
  fallbackTitle = 'Tini Touch Aesthetics',
}: ClinicImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-[#EBE6DD] text-[#18293D] p-6 text-center ${className}`}
      >
        <span className="font-display text-2xl font-medium tracking-tight">{fallbackTitle}</span>
        <span className="mt-1 text-xs text-[#46576B]">South Reno, Nevada</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading="eager"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
