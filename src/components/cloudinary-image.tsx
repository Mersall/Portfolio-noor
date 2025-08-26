'use client';

import { CldImage } from 'next-cloudinary';
import { useState } from 'react';
import Image from 'next/image';

interface CloudinaryImageProps {
  src: string;
  alt: string;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
  fill?: boolean;
  sizes?: string;
  crop?: 'fill' | 'fit' | 'scale' | 'pad' | 'thumb';
  gravity?: 'auto' | 'face' | 'center';
  quality?: 'auto' | 'auto:best' | 'auto:good' | 'auto:eco' | 'auto:low' | number;
}

export function CloudinaryImage({
  src,
  alt,
  width,
  height,
  className,
  priority = false,
  fill = false,
  sizes,
  crop = 'fill',
  gravity = 'auto',
  quality = 'auto',
}: CloudinaryImageProps) {
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(false);

  // Check if the image is from Cloudinary
  const isCloudinaryUrl = src.includes('cloudinary.com');
  
  if (!isCloudinaryUrl || error) {
    // Fallback to regular Next.js Image for non-Cloudinary images or on error
    return (
      <Image
        src={src}
        alt={alt}
        width={fill ? undefined : width}
        height={fill ? undefined : height}
        className={className}
        priority={priority}
        fill={fill}
        sizes={sizes}
        onLoad={() => setIsLoading(false)}
      />
    );
  }

  // Extract public ID from Cloudinary URL
  const publicId = src.split('/upload/')[1] || src;

  return (
    <div className={`relative ${fill ? 'w-full h-full' : ''}`}>
      {isLoading && (
        <div className="absolute inset-0 bg-gray-200 dark:bg-gray-800 animate-pulse" />
      )}
      <CldImage
        src={publicId}
        alt={alt}
        width={width}
        height={height}
        className={className}
        priority={priority}
        fill={fill}
        sizes={sizes}
        crop={crop}
        gravity={gravity}
        quality={quality}
        format="auto"
        onLoad={() => setIsLoading(false)}
        onError={() => setError(true)}
      />
    </div>
  );
}