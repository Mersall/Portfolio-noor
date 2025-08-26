import { v2 as cloudinary } from 'cloudinary';

// Configure Cloudinary
cloudinary.config({
  cloud_name: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
  secure: true
});

// Upload configuration options
export const uploadOptions = {
  use_filename: true,
  unique_filename: true,
  overwrite: true,
  invalidate: true,
  resource_type: 'auto' as const,
};

// Image transformation presets
export const transformations = {
  thumbnail: {
    width: 300,
    height: 300,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto',
    format: 'auto'
  },
  projectCover: {
    width: 800,
    height: 600,
    crop: 'fill',
    gravity: 'auto',
    quality: 'auto:good',
    format: 'auto'
  },
  projectFull: {
    width: 1200,
    quality: 'auto:best',
    format: 'auto'
  },
  avatar: {
    width: 200,
    height: 200,
    crop: 'thumb',
    gravity: 'face',
    quality: 'auto',
    format: 'auto'
  }
};

// Helper function to extract public ID from Cloudinary URL
export function getPublicIdFromUrl(url: string): string | null {
  try {
    const matches = url.match(/\/v\d+\/(.+)\.\w+$/);
    return matches ? matches[1] : null;
  } catch {
    return null;
  }
}

// Helper function to generate optimized URL
export function getOptimizedUrl(publicId: string, transformation: keyof typeof transformations) {
  return cloudinary.url(publicId, {
    transformation: transformations[transformation],
    secure: true
  });
}

export default cloudinary;