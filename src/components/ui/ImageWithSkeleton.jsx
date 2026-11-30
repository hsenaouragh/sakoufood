import { useState } from 'react'

/**
 * ImageWithSkeleton Component
 * Prevents Cumulative Layout Shift (CLS) by maintaining aspect ratio.
 * Displays a soft, brand-tinted shimmer skeleton until the image finishes loading.
 */
export const ImageWithSkeleton = ({
  src,
  alt = '',
  aspectRatio = 'aspect-[16/9]',
  className = '',
  imgClassName = '',
  fallbackBg = 'bg-[#E0F2EF]',
  loading = 'lazy',
  onLoad,
  ...props
}) => {
  const [loaded, setLoaded] = useState(false)
  const [error, setError] = useState(false)

  return (
    <div className={`relative overflow-hidden ${aspectRatio} ${fallbackBg} ${className}`}>
      {/* Shimmer / Skeleton Loader */}
      {!loaded && !error && (
        <div
          aria-hidden="true"
          className="absolute inset-0 z-10 animate-pulse bg-gradient-to-r from-transparent via-white/30 to-transparent"
          style={{ backgroundSize: '200% 100%' }}
        />
      )}

      {/* Main Image */}
      {!error && src ? (
        <img
          src={src}
          alt={alt}
          loading={loading}
          onLoad={(e) => {
            setLoaded(true)
            onLoad?.(e)
          }}
          onError={() => setError(true)}
          className={`h-full w-full object-cover transition-opacity duration-500 ${
            loaded ? 'opacity-100' : 'opacity-0'
          } ${imgClassName}`}
          {...props}
        />
      ) : (
        /* Graceful Fallback if image unavailable */
        <div className="flex h-full w-full flex-col items-center justify-center p-4 text-center">
          <svg
            className="h-10 w-10 text-[#00BFA5]/60"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M2 16s3-2 6-2 6 2 6 2 3-2 6-2" />
            <path d="M2 12s3-2 6-2 6 2 6 2 3-2 6-2" />
            <path d="M2 8s3-2 6-2 6 2 6 2 3-2 6-2" />
          </svg>
          <span className="mt-2 text-xs font-semibold text-[#0D223F]/60">
            {alt || 'Seafood Product'}
          </span>
        </div>
      )}
    </div>
  )
}

export default ImageWithSkeleton
