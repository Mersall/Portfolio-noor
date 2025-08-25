
'use client';

import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, getDoc, FirestoreError, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import type { Project } from '@/lib/data';
import { v4 as uuidv4 } from 'uuid';

type ProjectFormData = Omit<Project, 'slug' | 'coverImageUrl' | 'additionalImageUrls'> & {
    slug: string;
    coverImageUrl?: string;
    coverImageFile?: File;
    additionalImageUrls?: string[];
    additionalImageFiles?: File[];
};


// Helper to upload a single file and return its URL
const uploadFile = async (file: File, slug: string): Promise<string> => {
    const fileRef = ref(storage, `projects/${slug}/${uuidv4()}-${file.name}`);
    const snapshot = await uploadBytes(fileRef, file);
    return await getDownloadURL(snapshot.ref);
};

// CREATE
export async function createProject(projectData: ProjectFormData) {
    const { coverImageFile, additionalImageFiles, slug, ...rest } = projectData;

    let coverImageUrl = '';
    if (coverImageFile) {
        coverImageUrl = await uploadFile(coverImageFile, slug);
    }

    const additionalImageUrls: string[] = [];
    if (additionalImageFiles && additionalImageFiles.length > 0) {
        const uploadPromises = additionalImageFiles.map(file => uploadFile(file, slug));
        additionalImageUrls.push(...await Promise.all(uploadPromises));
    }
    
    const projectDocRef = doc(db, 'projects', slug);

    const finalProjectData: Omit<Project, 'slug'> & { slug: string } = {
        ...rest,
        slug,
        coverImageUrl,
        additionalImageUrls,
    };

    await setDoc(projectDocRef, finalProjectData);

    return slug;
}

// UPDATE
export async function updateProject(slug: string, projectData: Partial<ProjectFormData>) {
    const docRef = doc(db, 'projects', slug);
    const { coverImageFile, additionalImageFiles, ...rest } = projectData;

    const dataToUpdate: { [key: string]: any } = { ...rest };

    const oldDocSnap = await getDoc(docRef);
    const oldData = oldDocSnap.exists() ? oldDocSnap.data() as Project : null;

    // Handle Cover Image Update
    if (coverImageFile) {
        dataToUpdate.coverImageUrl = await uploadFile(coverImageFile, slug);
        // Delete old cover image if it exists and is different
        if (oldData?.coverImageUrl && oldData.coverImageUrl !== dataToUpdate.coverImageUrl) {
            try {
                await deleteObject(ref(storage, oldData.coverImageUrl));
            } catch (error: any) {
                 if (error.code !== 'storage/object-not-found') {
                    console.warn("Could not delete old cover image, continuing update.", error);
                }
            }
        }
    }

    // Handle Additional Images
    let finalAdditionalUrls = projectData.additionalImageUrls || [];
    if (additionalImageFiles && additionalImageFiles.length > 0) {
        const uploadPromises = additionalImageFiles.map(file => uploadFile(file, slug));
        const newUrls = await Promise.all(uploadPromises);
        finalAdditionalUrls = [...finalAdditionalUrls, ...newUrls];
    }
    dataToUpdate.additionalImageUrls = finalAdditionalUrls;
    
    // Delete any images that were removed in the form
    const oldUrls = oldData?.additionalImageUrls || [];
    const removedUrls = oldUrls.filter(url => !finalAdditionalUrls.includes(url));
    if (removedUrls.length > 0) {
        const deletePromises = removedUrls.map(url => {
            return deleteObject(ref(storage, url)).catch(err => {
                 if (err.code !== 'storage/object-not-found') {
                    console.warn(`Failed to delete removed image ${url}`, err)
                 }
            });
        });
        await Promise.all(deletePromises);
    }


    await updateDoc(docRef, dataToUpdate);
}


// DELETE
export async function deleteProject(slug: string) {
    const docRef = doc(db, 'projects', slug);
    const docSnap = await getDoc(docRef);

    if (!docSnap.exists()) {
         throw new Error("Project not found");
    }
    
    const projectData = docSnap.data() as Project;
    const deletePromises: Promise<any>[] = [];

    // Delete cover image
    if (projectData.coverImageUrl) {
        deletePromises.push(deleteObject(ref(storage, projectData.coverImageUrl)).catch(err => {
            if (err.code !== 'storage/object-not-found') console.error("Error deleting cover image", err);
        }));
    }

    // Delete additional images
    if (projectData.additionalImageUrls && projectData.additionalImageUrls.length > 0) {
        projectData.additionalImageUrls.forEach(url => {
            deletePromises.push(deleteObject(ref(storage, url)).catch(err => {
                 if (err.code !== 'storage/object-not-found') console.error("Error deleting additional image", err);
            }));
        });
    }

    // Wait for all storage deletions to settle before deleting the database record
    await Promise.allSettled(deletePromises);
    await deleteDoc(docRef);
}
