import { createServerClient, type CookieOptions } from '@supabase/ssr'
import { cookies } from 'next/headers'
import type { Database } from './supabase'

/**
 * Create a Supabase client for use in Server Components
 * This client only reads cookies, never modifies them
 */
export function createSupabaseServerComponentClient() {
  const cookieStore = cookies()

  return createServerClient<Database>(
    process.env.NEXT_PUBLIC_SUPABASE_URL!,
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
    {
      cookies: {
        get(name: string) {
          return cookieStore.get(name)?.value
        },
        set(name: string, value: string, options: CookieOptions) {
          // Server Components cannot modify cookies
          // This is a no-op to prevent errors
        },
        remove(name: string, options: CookieOptions) {
          // Server Components cannot modify cookies
          // This is a no-op to prevent errors
        },
      },
    }
  )
}