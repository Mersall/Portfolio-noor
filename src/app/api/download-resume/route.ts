import { NextRequest, NextResponse } from 'next/server';
import { createSupabaseServerClient } from '@/lib/supabase-server';

export async function GET(request: NextRequest) {
  try {
    // Get the resume URL from settings using server client
    const supabase = createSupabaseServerClient();
    
    const { data, error } = await supabase
      .from('settings')
      .select('resume_url')
      .eq('id', 'site')
      .single();
    
    if (error) {
      console.error('Database error:', error);
      if (error.code === 'PGRST116') {
        return new NextResponse('No settings found in database', { status: 404 });
      }
      if (error.code === 'PGRST205' || error.message?.includes('relation "public.settings" does not exist')) {
        return new NextResponse('Settings table not found. Please run setup-supabase.sql', { status: 500 });
      }
      return new NextResponse(`Database error: ${error.message}`, { status: 500 });
    }
    
    if (!data || !data.resume_url) {
      return new NextResponse('Resume URL not set in settings', { status: 404 });
    }
    
    const resumeUrl = data.resume_url;
    
    // For Supabase Storage URLs, just redirect (they work perfectly)
    if (resumeUrl.includes('/storage/v1/object/public/')) {
      return NextResponse.redirect(resumeUrl);
    }
    
    // For Cloudinary URLs, we need to handle them specially
    if (resumeUrl.includes('cloudinary.com')) {
      try {
        // Try to fetch the PDF directly from Cloudinary
        // This bypasses the redirect restriction by serving through our API
        const pdfResponse = await fetch(resumeUrl);
        
        if (pdfResponse.ok) {
          // Get the PDF content
          const pdfBuffer = await pdfResponse.arrayBuffer();
          
          // Serve the PDF through our API with proper headers
          return new NextResponse(pdfBuffer, {
            status: 200,
            headers: {
              'Content-Type': 'application/pdf',
              'Content-Disposition': 'attachment; filename="resume.pdf"',
              'Content-Length': pdfBuffer.byteLength.toString(),
              'Cache-Control': 'public, max-age=3600', // Cache for 1 hour
            },
          });
        } else if (pdfResponse.status === 401 || pdfResponse.status === 403) {
          console.error('Cloudinary PDF access denied:', pdfResponse.status);
          
          // Try alternative: construct a public URL if possible
          if (resumeUrl.includes('/image/upload/')) {
            // Try changing to raw format
            const rawUrl = resumeUrl.replace('/image/upload/', '/raw/upload/').replace('.pdf', '');
            const rawResponse = await fetch(rawUrl);
            
            if (rawResponse.ok) {
              const pdfBuffer = await rawResponse.arrayBuffer();
              return new NextResponse(pdfBuffer, {
                status: 200,
                headers: {
                  'Content-Type': 'application/pdf',
                  'Content-Disposition': 'attachment; filename="resume.pdf"',
                  'Content-Length': pdfBuffer.byteLength.toString(),
                  'Cache-Control': 'public, max-age=3600',
                },
              });
            }
          }
          
          // If all attempts fail, provide helpful error message
          return new NextResponse(
            `PDF download failed. Please try one of these solutions:\n\n` +
            `1. Re-upload the PDF in the admin panel (it will use the correct format)\n` +
            `2. Use an alternative hosting service (Google Drive, Dropbox)\n` +
            `3. Contact Cloudinary support to enable PDF delivery\n\n` +
            `Error: ${pdfResponse.statusText}`,
            { 
              status: 403,
              headers: { 'Content-Type': 'text/plain' }
            }
          );
        } else {
          // Other errors
          console.error('Failed to fetch PDF:', pdfResponse.status, pdfResponse.statusText);
          return new NextResponse('Failed to download PDF', { status: pdfResponse.status });
        }
      } catch (err) {
        console.error('Error downloading PDF:', err);
        return new NextResponse(
          `Error downloading PDF: ${err instanceof Error ? err.message : 'Unknown error'}`, 
          { status: 500 }
        );
      }
    }
    
    // For non-Cloudinary URLs, redirect directly
    return NextResponse.redirect(resumeUrl);
    
  } catch (error) {
    console.error('Error in download resume:', error);
    return new NextResponse(`Internal server error: ${error instanceof Error ? error.message : 'Unknown error'}`, { status: 500 });
  }
}