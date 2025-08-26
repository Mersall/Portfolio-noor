'use client';

import { createSupabaseBrowserClient } from '@/lib/supabase-browser';
import type { Project } from '@/lib/data';
import { v4 as uuidv4 } from 'uuid';
import { uploadToCloudinary, uploadToCloudinaryWithProgress, deleteFromCloudinary, extractPublicId } from '@/lib/cloudinary-client';

type ProjectFormData = Omit<Project, 'slug' | 'coverImageUrl' | 'additionalImageUrls'> & {
    slug: string;
    coverImageUrl?: string;
    coverImageFile?: File;
    additionalImageUrls?: string[];
    additionalImageFiles?: File[];
};

// Helper to upload a single file to Cloudinary
const uploadFile = async (file: File, folder: string, onProgress?: (percentage: number) => void): Promise<string> => {
    try {
        const url = onProgress 
            ? await uploadToCloudinaryWithProgress(file, `portfolio/projects/${folder}`, onProgress)
            : await uploadToCloudinary(file, `portfolio/projects/${folder}`);
        return url;
    } catch (error) {
        console.error('Upload error:', error);
        throw new Error(`Failed to upload file: ${file.name}`);
    }
};

// CREATE
export async function createProject(
    projectData: ProjectFormData,
    onUploadProgress?: (type: 'cover' | 'additional', progress: number, fileIndex?: number) => void
) {
    const supabase = createSupabaseBrowserClient();
    const { coverImageFile, additionalImageFiles, slug, ...rest } = projectData;

    let coverImageUrl = '';
    if (coverImageFile) {
        coverImageUrl = await uploadFile(
            coverImageFile, 
            slug,
            onUploadProgress ? (progress) => onUploadProgress('cover', progress) : undefined
        );
    }

    const additionalImageUrls: string[] = [];
    if (additionalImageFiles && additionalImageFiles.length > 0) {
        for (let i = 0; i < additionalImageFiles.length; i++) {
            const file = additionalImageFiles[i];
            const url = await uploadFile(
                file,
                slug,
                onUploadProgress ? (progress) => onUploadProgress('additional', progress, i) : undefined
            );
            additionalImageUrls.push(url);
        }
    }

    const finalProjectData = {
        ...rest,
        slug,
        cover_image_url: coverImageUrl,
        additional_image_urls: additionalImageUrls,
    };

    const { error } = await supabase
        .from('projects')
        .insert(finalProjectData);

    if (error) {
        console.error('Insert error:', error);
        throw new Error(`Failed to create project: ${error.message}`);
    }

    return slug;
}

// UPDATE
export async function updateProject(
    slug: string, 
    projectData: Partial<ProjectFormData>,
    onUploadProgress?: (type: 'cover' | 'additional', progress: number, fileIndex?: number) => void
) {
    const supabase = createSupabaseBrowserClient();
    const { coverImageFile, additionalImageFiles, ...rest } = projectData;

    // Get existing project data
    const { data: existingProject, error: fetchError } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .single();

    if (fetchError) {
        throw new Error(`Failed to fetch project: ${fetchError.message}`);
    }

    const dataToUpdate: Record<string, any> = {};

    // Map the data fields
    Object.entries(rest).forEach(([key, value]) => {
        if (value !== undefined) {
            // Convert camelCase to snake_case for database fields
            const dbKey = key.replace(/([A-Z])/g, '_$1').toLowerCase();
            dataToUpdate[dbKey] = value;
        }
    });

    // Handle Cover Image Update
    if (coverImageFile) {
        dataToUpdate.cover_image_url = await uploadFile(
            coverImageFile, 
            slug,
            onUploadProgress ? (progress) => onUploadProgress('cover', progress) : undefined
        );
        
        // Delete old cover image from Cloudinary if it exists
        if (existingProject?.cover_image_url) {
            const publicId = extractPublicId(existingProject.cover_image_url);
            if (publicId) {
                await deleteFromCloudinary(publicId).catch(err => 
                    console.warn("Could not delete old cover image:", err)
                );
            }
        }
    }

    // Handle Additional Images
    let finalAdditionalUrls = projectData.additionalImageUrls || [];
    if (additionalImageFiles && additionalImageFiles.length > 0) {
        const newUrls: string[] = [];
        for (let i = 0; i < additionalImageFiles.length; i++) {
            const file = additionalImageFiles[i];
            const url = await uploadFile(
                file,
                slug,
                onUploadProgress ? (progress) => onUploadProgress('additional', progress, i) : undefined
            );
            newUrls.push(url);
        }
        finalAdditionalUrls = [...finalAdditionalUrls, ...newUrls];
    }
    dataToUpdate.additional_image_urls = finalAdditionalUrls;

    // Delete removed images from Cloudinary
    const oldUrls = existingProject?.additional_image_urls || [];
    const removedUrls = oldUrls.filter(url => !finalAdditionalUrls.includes(url));
    if (removedUrls.length > 0) {
        const deletePromises = removedUrls.map(url => {
            const publicId = extractPublicId(url);
            if (publicId) {
                return deleteFromCloudinary(publicId).catch(err => 
                    console.warn(`Failed to delete removed image:`, err)
                );
            }
            return Promise.resolve();
        });
        await Promise.all(deletePromises);
    }

    const { error: updateError } = await supabase
        .from('projects')
        .update(dataToUpdate)
        .eq('slug', slug);

    if (updateError) {
        throw new Error(`Failed to update project: ${updateError.message}`);
    }
}

// DELETE
export async function deleteProject(slug: string) {
    const supabase = createSupabaseBrowserClient();
    
    // Get project data first
    const { data: project, error: fetchError } = await supabase
        .from('projects')
        .select('*')
        .eq('slug', slug)
        .single();

    if (fetchError) {
        throw new Error(`Project not found: ${fetchError.message}`);
    }

    // Delete all images from Cloudinary
    const deletePromises: Promise<void>[] = [];
    
    // Delete cover image
    if (project.cover_image_url) {
        const coverPublicId = extractPublicId(project.cover_image_url);
        if (coverPublicId) {
            deletePromises.push(
                deleteFromCloudinary(coverPublicId).catch(err => 
                    console.error("Error deleting cover image:", err)
                )
            );
        }
    }
    
    // Delete additional images
    if (project.additional_image_urls && project.additional_image_urls.length > 0) {
        project.additional_image_urls.forEach(url => {
            const publicId = extractPublicId(url);
            if (publicId) {
                deletePromises.push(
                    deleteFromCloudinary(publicId).catch(err => 
                        console.error("Error deleting additional image:", err)
                    )
                );
            }
        });
    }

    // Wait for all image deletions to complete
    await Promise.allSettled(deletePromises);

    // Delete the project record from database
    const { error: deleteError } = await supabase
        .from('projects')
        .delete()
        .eq('slug', slug);

    if (deleteError) {
        throw new Error(`Failed to delete project: ${deleteError.message}`);
    }
}