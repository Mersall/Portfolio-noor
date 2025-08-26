import { createSupabaseBrowserClient } from './supabase-browser';

export async function uploadDocumentToSupabase(
  file: File,
  path: string
): Promise<string | null> {
  const supabase = createSupabaseBrowserClient();
  
  try {
    // Upload file to Supabase Storage
    const { data, error } = await supabase.storage
      .from('documents')
      .upload(path, file, {
        contentType: file.type,
        upsert: true // Replace if exists
      });

    if (error) {
      console.error('Error uploading to Supabase:', error);
      return null;
    }

    // Get public URL
    const { data: { publicUrl } } = supabase.storage
      .from('documents')
      .getPublicUrl(data.path);

    return publicUrl;
  } catch (error) {
    console.error('Error in uploadDocumentToSupabase:', error);
    return null;
  }
}

export async function deleteDocumentFromSupabase(path: string): Promise<boolean> {
  const supabase = createSupabaseBrowserClient();
  
  try {
    const { error } = await supabase.storage
      .from('documents')
      .remove([path]);

    if (error) {
      console.error('Error deleting from Supabase:', error);
      return false;
    }

    return true;
  } catch (error) {
    console.error('Error in deleteDocumentFromSupabase:', error);
    return false;
  }
}

// Extract path from Supabase Storage URL
export function extractSupabaseStoragePath(url: string): string | null {
  try {
    const match = url.match(/\/storage\/v1\/object\/public\/documents\/(.+)$/);
    return match ? match[1] : null;
  } catch {
    return null;
  }
}