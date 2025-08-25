
'use client';

import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, getDoc, FirestoreError, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import type { Project } from '@/lib/data';

// CREATE
export async function createProject(projectData: Omit<Project, 'slug' | 'imageUrl'> & { imageFile?: File, slug: string }) {
    let imageUrl = '';
    
    if (projectData.imageFile) {
        const storageRef = ref(storage, `projects/${projectData.slug}/${projectData.imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, projectData.imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
    }
    
    const { imageFile, ...rest } = projectData;

    // We explicitly use the slug as the document ID
    const projectDocRef = doc(db, 'projects', projectData.slug);

    await setDoc(projectDocRef, {
        ...rest,
        imageUrl: imageUrl
    });
    return projectData.slug;
}

// UPDATE
export async function updateProject(slug: string, projectData: Partial<Project> & { imageFile?: File }) {
    const docRef = doc(db, 'projects', slug);

    let imageUrl = projectData.imageUrl;
    if (projectData.imageFile) {
        const storageRef = ref(storage, `projects/${slug}/${projectData.imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, projectData.imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
    }

    const { imageFile, ...rest } = projectData;
    const dataToUpdate: Partial<Project> & { imageUrl?: string } = {
        ...rest,
    };

    if(imageUrl !== undefined) {
        dataToUpdate.imageUrl = imageUrl;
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
    
    // Also delete image from storage
    const projectData = docSnap.data() as Project;
    if(projectData.imageUrl) {
        try {
            // Since we know the storage path structure, we can derive it.
            // This is more robust than trying to create a ref from the full URL.
            const path = `projects/${slug}/${projectData.imageUrl.split('/').pop()?.split('?')[0]}`;
            const imageRef = ref(storage, path);
            await deleteObject(imageRef);
        } catch (error: any) {
             if (error.code !== 'storage/object-not-found') {
                console.error("Error deleting image from storage:", error);
            }
        }
    }

    await deleteDoc(docRef);
}
