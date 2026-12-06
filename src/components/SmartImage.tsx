import { useState } from 'react';
import { Compass } from 'lucide-react';

interface SmartImageProps {
  src: string;
  alt: string;
  className?: string;
  priority?: boolean;
}

export function SmartImage({ src, alt, className = '', priority = false }: SmartImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#EAE3D5] via-[#F3EFE7] to-[#E2D7C3] p-6 text-center text-[#1F1F1F]/70 ${className}`}
      >
        <Compass className="h-7 w-7 text-[#B8893B] mb-2" strokeWidth={1.5} />
        <span className="font-serif text-sm font-medium text-[#1F1F1F] max-w-[22ch]">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      loading={priority ? 'eager' : 'lazy'}
      decoding={priority ? 'sync' : 'async'}
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
