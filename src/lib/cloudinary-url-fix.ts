/**
 * Fixes Cloudinary URLs for PDFs that were uploaded as images
 * Instead of changing the resource type, we'll add fl_attachment to force download
 */
export function fixCloudinaryUrl(url: string): string {
  if (!url) return url;
  
  // Check if it's a PDF
  const isPdf = url.toLowerCase().endsWith('.pdf');
  
  if (isPdf && url.includes('cloudinary.com')) {
    // Add fl_attachment flag to force download
    // This works even if the PDF was uploaded as an image
    if (url.includes('/upload/')) {
      return url.replace('/upload/', '/upload/fl_attachment/');
    }
  }
  
  return url;
}