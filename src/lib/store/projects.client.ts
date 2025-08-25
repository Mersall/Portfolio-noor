

'use client';

import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, getDoc, FirestoreError, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import type { Project } from '@/lib/data';

// CREATE
export async function createProject(projectData: Omit<Project, 'imageUrl'> & { imageFile?: File }) {
    const { imageFile, slug, ...rest } = projectData;
    let imageUrl = '';

    if (imageFile) {
        const storageRef = ref(storage, `projects/${slug}/${imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
    }
    
    const projectDocRef = doc(db, 'projects', slug);

    await setDoc(projectDocRef, {
        ...rest,
        slug,
        imageUrl,
    });

    return slug;
}

// UPDATE
export async function updateProject(slug: string, projectData: Partial<Project> & { imageFile?: File }) {
    const docRef = doc(db, 'projects', slug);
    const { imageFile, ...rest } = projectData;

    const dataToUpdate: { [key: string]: any } = { ...rest };

    if (imageFile) {
        // First, get the old project data to find the old image URL
        const oldDocSnap = await getDoc(docRef);
        if (oldDocSnap.exists()) {
            const oldData = oldDocSnap.data() as Project;
            // If there's an old image, delete it after the new one is uploaded.
            if (oldData.imageUrl) {
                 try {
                    const oldImageRef = ref(storage, oldData.imageUrl);
                    await deleteObject(oldImageRef);
                 } catch(error: any) {
                     if (error.code !== 'storage/object-not-found') {
                        console.warn("Could not delete old image, continuing update.", error);
                    }
                 }
            }
        }
        
        // Now, upload the new image
        const newStorageRef = ref(storage, `projects/${slug}/${imageFile.name}`);
        const snapshot = await uploadBytes(newStorageRef, imageFile);
        dataToUpdate.imageUrl = await getDownloadURL(snapshot.ref);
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
    if (projectData.imageUrl) {
        try {
            const imageRef = ref(storage, projectData.imageUrl);
            await deleteObject(imageRef);
        } catch (error: any) {
             if (error.code === 'storage/object-not-found') {
                console.log("Image already deleted or never existed.");
            } else {
                console.error("Error deleting image from storage:", error);
                // We don't re-throw because we want to proceed with deleting the DB entry
            }
        }
    }

    await deleteDoc(docRef);
}
