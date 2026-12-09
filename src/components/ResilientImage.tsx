import { useEffect, useState } from 'react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
  loading?: 'eager' | 'lazy';
  width?: number;
  height?: number;
}

export function ResilientImage({
  src,
  alt,
  className = '',
  fallbackTitle,
  loading = 'eager',
  width,
  height,
}: ResilientImageProps) {
  const [retryCount, setRetryCount] = useState(0);
  const [hasError, setHasError] = useState(false);

  useEffect(() => {
    setHasError(false);
    setRetryCount(0);
  }, [src]);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex items-center justify-center bg-[#D9D3C9]/55 text-[#171717] p-6 text-center ${className}`}
      >
        <span className="font-serif text-lg tracking-tight text-[#171717]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  const resolvedSrc = retryCount > 0 ? `${src}?retry=${retryCount}` : src;

  return (
    <img
      src={resolvedSrc}
      alt={alt}
      width={width}
      height={height}
      loading={loading}
      decoding="async"
      onError={() => {
        if (retryCount < 1) {
          setRetryCount((prev) => prev + 1);
        } else {
          setHasError(true);
        }
      }}
      className={className}
    />
  );
}
