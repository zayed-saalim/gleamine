import React, { useState } from 'react';
import { Sparkles } from 'lucide-react';

interface MediaFrameProps {
  src: string;
  alt: string;
  className?: string;
  imgClassName?: string;
  objectPosition?: string;
  fallbackLabel?: string;
  loading?: 'lazy' | 'eager';
}

export const MediaFrame: React.FC<MediaFrameProps> = ({
  src,
  alt,
  className = '',
  imgClassName = '',
  objectPosition = '50% 50%',
  fallbackLabel,
  loading = 'lazy',
}) => {
  const [failed, setFailed] = useState(false);

  if (failed || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#F8F7F5] via-[#F2EEFF] to-[#E8E7E5] text-[#111111]/60 ${className}`}
        role="img"
        aria-label={alt}
      >
        <Sparkles className="h-5 w-5 text-[#8064F5]/70 mb-2" strokeWidth={1.25} />
        <span className="font-serif text-lg tracking-wide text-[#111111]/70">
          {fallbackLabel || 'gleamine'}
        </span>
      </div>
    );
  }

  return (
    <div className={`overflow-hidden bg-[#F8F7F5] ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        style={{ objectPosition }}
        className={`h-full w-full object-cover ${imgClassName}`}
      />
    </div>
  );
};
