import { createSupabaseServerComponentClient } from '@/lib/supabase-server-component';
import type { SiteSettings } from './settings';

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

export async function getSettings(): Promise<SiteSettings | null> {
  const supabase = createSupabaseServerComponentClient();
  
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
    // Handle table not found error gracefully
    if (error.code === 'PGRST205' || error.code === 'PGRST301') {
      console.warn('⚠️ Settings table not found. Please run setup-supabase.sql in your Supabase SQL editor.');
      console.warn('📖 See QUICK_SETUP.md for detailed instructions.');
      // Return default settings instead of throwing
      return {
        siteTitle: 'James Finch * Digital Product Design',
        heroHeadline: 'Welcome to My Portfolio',
        aboutMeText: '⚠️ Database setup required. Please check QUICK_SETUP.md for instructions.',
        linkedinUrl: '',
        instagramUrl: '',
        behanceUrl: '',
        email: 'hello@example.com',
        aboutMeImageUrl: '',
        resumeUrl: '',
        colorPrimary: '#ffffff',
        colorBackground: '#000000',
        colorAccent: '#8b5cf6',
        artistName: 'Artist Name',
        contactPageTitle: "Let's Connect",
        contactPageText: "Have a project in mind, a question, or just want to say hello? I'd love to hear from you. Fill out the form or reach out via email or social media.",
      };
    }
    console.error("Error fetching settings: ", error);
    throw new Error(`Could not fetch settings: ${error.message || 'Unknown error'}`);
  }
}