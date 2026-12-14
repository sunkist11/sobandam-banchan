import React, {useState, useEffect} from 'react';
import {getImageUrl} from '../content';
import {DishPlaceholderIcon} from './Illustrations';

interface SafeImageProps {
  filename: string;
  alt: string;
  className?: string;
  wrapperClassName?: string;
  iconSize?: 'sm' | 'md' | 'lg';
  showLabelOnFallback?: boolean;
  loading?: 'lazy' | 'eager';
}

export function SafeImage({
  filename,
  alt,
  className = 'w-full h-full object-cover',
  wrapperClassName = 'w-full h-full',
  iconSize = 'md',
  showLabelOnFallback = false,
  loading = 'lazy',
}: SafeImageProps) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [filename]);

  const iconClass =
    iconSize === 'sm' ? 'w-7 h-7' : iconSize === 'lg' ? 'w-14 h-14' : 'w-10 h-10';

  if (failed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`${wrapperClassName} bg-[#F3ECE1] flex flex-col items-center justify-center text-center p-2 select-none`}
      >
        <DishPlaceholderIcon className={iconClass} />
        {showLabelOnFallback && (
          <span className="mt-1.5 text-[11px] text-[#8E8275] leading-snug line-clamp-1 max-w-[90%]">
            {alt}
          </span>
        )}
      </div>
    );
  }

  return (
    <img
      src={getImageUrl(filename)}
      alt={alt}
      loading={loading}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}
