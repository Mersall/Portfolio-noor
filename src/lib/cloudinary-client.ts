'use client';

// Client-side upload function using the Cloudinary upload widget or direct upload
export async function uploadToCloudinary(file: File, folder: string = 'portfolio'): Promise<string> {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('upload_preset', 'portfolio_uploads'); // You'll need to create this in Cloudinary dashboard
  formData.append('folder', folder);
  
  // Determine resource type based on file type
  const isPdf = file.type === 'application/pdf';
  const isImage = file.type.startsWith('image/');
  
  if (isPdf) {
    formData.append('resource_type', 'raw');
  } else if (!isImage) {
    formData.append('resource_type', 'auto');
  }
  
  const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
  
  try {
    const response = await fetch(
      `https://api.cloudinary.com/v1_1/${cloudName}/upload`,
      {
        method: 'POST',
        body: formData,
      }
    );
    
    if (!response.ok) {
      throw new Error('Upload failed');
    }
    
    const data = await response.json();
    return data.secure_url;
  } catch (error) {
    console.error('Cloudinary upload error:', error);
    throw new Error('Failed to upload file to Cloudinary');
  }
}

// Upload with progress tracking using XMLHttpRequest
export function uploadToCloudinaryWithProgress(
  file: File, 
  folder: string = 'portfolio',
  onProgress?: (percentage: number) => void
): Promise<string> {
  return new Promise((resolve, reject) => {
    const formData = new FormData();
    formData.append('file', file);
    formData.append('upload_preset', 'portfolio_uploads');
    formData.append('folder', folder);
    
    // Determine resource type based on file type
    const isPdf = file.type === 'application/pdf';
    const isImage = file.type.startsWith('image/');
    
    if (isPdf) {
      formData.append('resource_type', 'raw');
    } else if (!isImage) {
      formData.append('resource_type', 'auto');
    }
    
    const cloudName = process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME;
    const xhr = new XMLHttpRequest();
    
    xhr.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable && onProgress) {
        const percentage = Math.round((event.loaded * 100) / event.total);
        onProgress(percentage);
      }
    });
    
    xhr.addEventListener('load', () => {
      if (xhr.status === 200) {
        try {
          const data = JSON.parse(xhr.responseText);
          resolve(data.secure_url);
        } catch (error) {
          reject(new Error('Failed to parse upload response'));
        }
      } else {
        reject(new Error('Upload failed'));
      }
    });
    
    xhr.addEventListener('error', () => {
      reject(new Error('Network error during upload'));
    });
    
    xhr.open('POST', `https://api.cloudinary.com/v1_1/${cloudName}/upload`);
    xhr.send(formData);
  });
}

// Delete image from Cloudinary (requires server-side API route)
export async function deleteFromCloudinary(publicId: string): Promise<void> {
  try {
    const response = await fetch('/api/cloudinary/delete', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ publicId }),
    });
    
    if (!response.ok) {
      throw new Error('Delete failed');
    }
  } catch (error) {
    console.error('Cloudinary delete error:', error);
    throw new Error('Failed to delete image from Cloudinary');
  }
}

// Extract public ID from Cloudinary URL
export function extractPublicId(url: string): string | null {
  try {
    // Match the pattern after the version number (v123456789/)
    const matches = url.match(/\/v\d+\/(.+)$/);
    if (matches && matches[1]) {
      // Remove file extension
      return matches[1].replace(/\.[^/.]+$/, '');
    }
    return null;
  } catch {
    return null;
  }
}