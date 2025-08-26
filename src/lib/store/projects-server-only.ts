import { createSupabaseServerComponentClient } from '@/lib/supabase-server-component';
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

// GET ALL PROJECTS
export async function getProjects(): Promise<Project[]> {
    const supabase = createSupabaseServerComponentClient();
    
    try {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .order('year', { ascending: false });

        if (error) {
            throw error;
        }

        return (data || []).map(transformDbRowToProject);
    } catch (error: any) {
        // Handle table not found error gracefully
        if (error.code === 'PGRST205') {
            console.warn('⚠️ Projects table not found. Please run setup-supabase.sql');
            return [];
        }
        console.error("Error fetching projects:", error);
        throw new Error(`Failed to fetch projects: ${error.message}`);
    }
}

// GET FEATURED PROJECTS
export async function getFeaturedProjects(): Promise<Project[]> {
    const supabase = createSupabaseServerComponentClient();
    
    try {
        const { data, error } = await supabase
            .from('projects')
            .select('*')
            .eq('featured', true)
            .order('year', { ascending: false });

        if (error) {
            throw error;
        }

        return (data || []).map(transformDbRowToProject);
    } catch (error: any) {
        // Handle table not found error gracefully
        if (error.code === 'PGRST205') {
            console.warn('⚠️ Projects table not found. Please run setup-supabase.sql');
            return [];
        }
        console.error("Error fetching featured projects:", error);
        throw new Error(`Failed to fetch featured projects: ${error.message}`);
    }
}

// GET SINGLE PROJECT BY SLUG
export async function getProjectBySlug(slug: string): Promise<Project | null> {
    const supabase = createSupabaseServerComponentClient();
    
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
export const getProject = getProjectBySlug;