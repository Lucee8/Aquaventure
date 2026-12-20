import {useState} from 'react';
import {Waves} from 'lucide-react';

interface CoastalImageProps {
  src: string;
  alt: string;
  className?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'sync' | 'async';
}

export function CoastalImage({
  src,
  alt,
  className = '',
  loading = 'lazy',
  decoding = 'async',
}: CoastalImageProps) {
  const [hasError, setHasError] = useState(false);

  if (hasError) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#082032] via-[#0d3b59] to-[#0e7490] text-white/85 px-6 text-center ${className}`}
      >
        <Waves className="w-8 h-8 mb-2 opacity-75" strokeWidth={1.5} />
        <span className="text-xs font-medium tracking-wide max-w-[24ch] leading-relaxed">
          {alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      loading={loading}
      decoding={decoding}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
}
