import { useState, type ReactNode } from 'react';

interface SafeImageProps {
  src: string;
  alt: string;
  className?: string;
  fallback?: ReactNode;
}

export function SafeImage({ src, alt, className = '', fallback }: SafeImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex items-center justify-center bg-gradient-to-br from-slate-200 to-slate-300 dark:from-slate-800 dark:to-slate-900 text-slate-500 dark:text-slate-400 ${className}`}
        role="img"
        aria-label={alt}
      >
        {fallback ?? (
          <span className="text-xs font-semibold text-center px-3 line-clamp-2">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      className={className}
      onError={() => setHasError(true)}
    />
  );
}
