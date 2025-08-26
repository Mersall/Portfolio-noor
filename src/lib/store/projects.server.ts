import { createSupabaseBrowserClient } from '@/lib/supabase-browser';
import type { Project } from '@/lib/data';

// Helper to transform database row to Project type
function transformDbRowToProject(row: any): Project {
    return {
        slug: row.slug,
        title: row.title,
        role: row.role,
        summary: row.summary,
        description: row.description,
        coverImageUrl: row.cover_image_url || '',
        additionalImageUrls: row.additional_image_urls || [],
        tags: row.tags || [],
        year: row.year,
        featured: row.featured || false,
        view_count: row.view_count || 0,
    };
}

// Client-side versions for use in client components
export async function getProjectsClient(): Promise<Project[]> {
    const supabase = createSupabaseBrowserClient();
    
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('year', { ascending: false });

    if (error) {
        console.error("Error fetching projects:", error);
        throw new Error(`Failed to fetch projects: ${error.message}`);
    }

    return (data || []).map(transformDbRowToProject);
}

export async function getFeaturedProjectsClient(): Promise<Project[]> {
    const supabase = createSupabaseBrowserClient();
    
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('featured', true)
        .order('year', { ascending: false });

    if (error) {
        console.error("Error fetching featured projects:", error);
        throw new Error(`Failed to fetch featured projects: ${error.message}`);
    }

    return (data || []).map(transformDbRowToProject);
}

export async function getProjectBySlugClient(slug: string): Promise<Project | null> {
    const supabase = createSupabaseBrowserClient();
    
    const { data, error } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .single();

    if (error) {
        if (error.code === 'PGRST116') {
            // No rows returned
            return null;
        }
        console.error("Error fetching project:", error);
        throw new Error(`Failed to fetch project: ${error.message}`);
    }

    return data ? transformDbRowToProject(data) : null;
}

// Alias for backward compatibility
export const getProjectClient = getProjectBySlugClient;