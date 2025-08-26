import { createClient } from '@supabase/supabase-js'

const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

export type Database = {
  public: {
    Tables: {
      projects: {
        Row: {
          slug: string
          title: string
          role: string
          summary: string
          description: string
          cover_image_url: string | null
          additional_image_urls: string[] | null
          tags: string[] | null
          year: number
          featured: boolean
          created_at: string
        }
        Insert: {
          slug: string
          title: string
          role: string
          summary: string
          description: string
          cover_image_url?: string | null
          additional_image_urls?: string[] | null
          tags?: string[] | null
          year: number
          featured?: boolean
          created_at?: string
        }
        Update: {
          slug?: string
          title?: string
          role?: string
          summary?: string
          description?: string
          cover_image_url?: string | null
          additional_image_urls?: string[] | null
          tags?: string[] | null
          year?: number
          featured?: boolean
          created_at?: string
        }
      }
      messages: {
        Row: {
          id: string
          name: string
          email: string
          message: string
          read: boolean
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          message: string
          read?: boolean
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          message?: string
          read?: boolean
          created_at?: string
        }
      }
      settings: {
        Row: {
          id: string
          hero_headline: string | null
          about_me_text: string | null
          linkedin_url: string | null
          instagram_url: string | null
          behance_url: string | null
          email: string | null
          about_me_image_url: string | null
          resume_url: string | null
          color_primary: string | null
          color_background: string | null
          color_accent: string | null
          updated_at: string
        }
        Insert: {
          id?: string
          hero_headline?: string | null
          about_me_text?: string | null
          linkedin_url?: string | null
          instagram_url?: string | null
          behance_url?: string | null
          email?: string | null
          about_me_image_url?: string | null
          resume_url?: string | null
          color_primary?: string | null
          color_background?: string | null
          color_accent?: string | null
          updated_at?: string
        }
        Update: {
          id?: string
          hero_headline?: string | null
          about_me_text?: string | null
          linkedin_url?: string | null
          instagram_url?: string | null
          behance_url?: string | null
          email?: string | null
          about_me_image_url?: string | null
          resume_url?: string | null
          color_primary?: string | null
          color_background?: string | null
          color_accent?: string | null
          updated_at?: string
        }
      }
    }
  }
}