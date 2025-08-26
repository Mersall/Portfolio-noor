import { createSupabaseBrowserClient } from '@/lib/supabase-browser';
import { v4 as uuidv4 } from 'uuid';
import { uploadToCloudinary, deleteFromCloudinary, extractPublicId } from '@/lib/cloudinary-client';
import { uploadDocumentToSupabase, deleteDocumentFromSupabase, extractSupabaseStoragePath } from '@/lib/supabase-storage';

export type SiteSettings = {
  siteTitle: string;
  heroHeadline: string;
  aboutMeText: string;
  linkedinUrl: string;
  instagramUrl?: string;
  behanceUrl?: string;
  email: string;
  
  aboutMeImageUrl?: string;
  resumeUrl?: string;

  colorPrimary: string;
  colorBackground: string;
  colorAccent: string;
  
  // New fields for dynamic content
  artistName: string;
  contactPageTitle: string;
  contactPageText: string;
}

export type SiteSettingsFormData = SiteSettings & {
    aboutMeImageFile?: File;
    resumeFile?: File;
}

// Helper to transform database row to SiteSettings type
function transformDbRowToSettings(row: any): SiteSettings {
  return {
    siteTitle: row.site_title || 'Portfolio',
    heroHeadline: row.hero_headline || '',
    aboutMeText: row.about_me_text || '',
    linkedinUrl: row.linkedin_url || '',
    instagramUrl: row.instagram_url,
    behanceUrl: row.behance_url,
    email: row.email || '',
    aboutMeImageUrl: row.about_me_image_url,
    resumeUrl: row.resume_url,
    colorPrimary: row.color_primary || '#ffffff',
    colorBackground: row.color_background || '#000000',
    colorAccent: row.color_accent || '#8b5cf6',
    artistName: row.artist_name || 'Artist Name',
    contactPageTitle: row.contact_page_title || "Let's Connect",
    contactPageText: row.contact_page_text || "Have a project in mind, a question, or just want to say hello? I'd love to hear from you. Fill out the form or reach out via email or social media.",
  };
}

// Client-side settings functions have been moved to use browser client only
// For server-side getSettings, import from './settings.server'

export async function getSettingsClient(): Promise<SiteSettings | null> {
  const supabase = createSupabaseBrowserClient();
  
  try {
    const { data, error } = await supabase
      .from('settings')
      .select('*')
      .eq('id', 'site')
      .single();

    if (error) {
      if (error.code === 'PGRST116') {
        // No rows returned - return null
        return null;
      }
      throw error;
    }

    return data ? transformDbRowToSettings(data) : null;
  } catch (error: any) {
    if (error.code === 'PGRST301') {
      throw new Error("Settings table not found. Please ensure the database schema is created in Supabase.");
    }
    console.error("Error fetching settings: ", error);
    throw new Error(`Could not fetch settings: ${error.message || 'Unknown error'}`);
  }
}

export async function saveSettings(settings: SiteSettingsFormData): Promise<void> {
  const supabase = createSupabaseBrowserClient();
  const { aboutMeImageFile, resumeFile, ...settingsData } = settings;

  // Get existing settings to check for old images
  const existingSettings = await getSettingsClient();

  // Transform to database format
  const dbSettings: any = {
    id: 'site',
    site_title: settingsData.siteTitle,
    hero_headline: settingsData.heroHeadline,
    about_me_text: settingsData.aboutMeText,
    linkedin_url: settingsData.linkedinUrl,
    instagram_url: settingsData.instagramUrl,
    behance_url: settingsData.behanceUrl,
    email: settingsData.email,
    color_primary: settingsData.colorPrimary,
    color_background: settingsData.colorBackground,
    color_accent: settingsData.colorAccent,
    about_me_image_url: settingsData.aboutMeImageUrl,
    resume_url: settingsData.resumeUrl,
    artist_name: settingsData.artistName,
    contact_page_title: settingsData.contactPageTitle,
    contact_page_text: settingsData.contactPageText,
  };

  // Handle About Me Image Upload
  if (aboutMeImageFile) {
    try {
      const imageUrl = await uploadToCloudinary(aboutMeImageFile, 'portfolio/settings');
      dbSettings.about_me_image_url = imageUrl;
      
      // Delete old image from Cloudinary if it exists
      if (existingSettings?.aboutMeImageUrl && existingSettings.aboutMeImageUrl !== imageUrl) {
        const oldPublicId = extractPublicId(existingSettings.aboutMeImageUrl);
        if (oldPublicId) {
          await deleteFromCloudinary(oldPublicId).catch(err => 
            console.warn("Could not delete old about me image:", err)
          );
        }
      }
    } catch (error: any) {
      throw new Error(`Failed to upload about me image: ${error.message}`);
    }
  }

  // Handle Resume Upload
  if (resumeFile) {
    try {
      // Use Supabase Storage for PDFs to avoid Cloudinary free tier restrictions
      if (resumeFile.type === 'application/pdf') {
        const fileName = `resume-${Date.now()}.pdf`;
        const resumeUrl = await uploadDocumentToSupabase(resumeFile, fileName);
        
        if (!resumeUrl) {
          throw new Error('Failed to upload PDF to Supabase Storage');
        }
        
        dbSettings.resume_url = resumeUrl;
        
        // Delete old resume if it exists
        if (existingSettings?.resumeUrl && existingSettings.resumeUrl !== resumeUrl) {
          // Check if old URL is from Supabase Storage
          if (existingSettings.resumeUrl.includes('/storage/v1/object/public/documents/')) {
            const oldPath = extractSupabaseStoragePath(existingSettings.resumeUrl);
            if (oldPath) {
              await deleteDocumentFromSupabase(oldPath).catch(err => 
                console.warn("Could not delete old resume from Supabase:", err)
              );
            }
          } 
          // If it's from Cloudinary, try to delete it
          else if (existingSettings.resumeUrl.includes('cloudinary.com')) {
            const oldPublicId = extractPublicId(existingSettings.resumeUrl);
            if (oldPublicId) {
              await deleteFromCloudinary(oldPublicId).catch(err => 
                console.warn("Could not delete old resume from Cloudinary:", err)
              );
            }
          }
        }
      } else {
        // For non-PDF files, use Cloudinary
        const resumeUrl = await uploadToCloudinary(resumeFile, 'portfolio/settings');
        dbSettings.resume_url = resumeUrl;
        
        // Delete old resume from Cloudinary if it exists
        if (existingSettings?.resumeUrl && existingSettings.resumeUrl !== resumeUrl) {
          const oldPublicId = extractPublicId(existingSettings.resumeUrl);
          if (oldPublicId) {
            await deleteFromCloudinary(oldPublicId).catch(err => 
              console.warn("Could not delete old resume:", err)
            );
          }
        }
      }
    } catch (error: any) {
      throw new Error(`Failed to upload resume: ${error.message}`);
    }
  }

  // Upsert settings in database
  const { error } = await supabase
    .from('settings')
    .upsert(dbSettings, {
      onConflict: 'id',
    });

  if (error) {
    console.error("Error saving settings:", error);
    throw new Error(`Failed to save settings: ${error.message}`);
  }
}