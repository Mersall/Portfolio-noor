import { NextResponse } from 'next/server';
import cloudinary from '@/lib/cloudinary';

// Generate signature for secure uploads
export async function POST(request: Request) {
  try {
    const { folder } = await request.json();
    
    const timestamp = Math.round(new Date().getTime() / 1000);
    const params = {
      timestamp,
      folder: folder || 'portfolio',
      upload_preset: 'portfolio_uploads',
    };
    
    const signature = cloudinary.utils.api_sign_request(
      params,
      process.env.CLOUDINARY_API_SECRET!
    );
    
    return NextResponse.json({
      signature,
      timestamp,
      cloudName: process.env.NEXT_PUBLIC_CLOUDINARY_CLOUD_NAME,
      apiKey: process.env.CLOUDINARY_API_KEY,
    });
  } catch (error) {
    console.error('Signature generation error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}