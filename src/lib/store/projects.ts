
'use client';

import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, getDoc, FirestoreError, setDoc } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL, deleteObject } from 'firebase/storage';
import type { Project } from '@/lib/data';

const projectsCollection = collection(db, 'projects');

// CREATE
export async function createProject(projectData: Omit<Project, 'slug' | 'imageUrl'> & { imageFile?: File, slug: string, imageUrl: string }) {
    let imageUrl = projectData.imageUrl || '';
    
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


// READ
export async function getProjects(): Promise<Project[]> {
    try {
        const querySnapshot = await getDocs(projectsCollection);
        return querySnapshot.docs.map(doc => ({ ...doc.data(), slug: doc.id } as Project));
    } catch (error) {
        if (error instanceof FirestoreError && error.code === 'failed-precondition') {
            throw new Error("Firestore is not enabled. Please create a Firestore database in your Firebase console.");
        }
        console.error("Error fetching projects: ", error);
        throw new Error("Could not fetch projects from Firestore.");
    }
}


export async function getProject(slug: string): Promise<Project | null> {
    const docRef = doc(db, 'projects', slug);
    const docSnap = await getDoc(docRef);

    if (docSnap.exists()) {
        return { ...docSnap.data(), slug: docSnap.id } as Project;
    } else {
        // Fallback to querying by slug field for older data
        const q = query(projectsCollection, where("slug", "==", slug));
        const querySnapshot = await getDocs(q);

        if (querySnapshot.empty) {
            return null;
        }
        const projectDoc = querySnapshot.docs[0];
        return { ...projectDoc.data(), slug: projectDoc.id } as Project;
    }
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
            const imageRef = ref(storage, projectData.imageUrl);
            await deleteObject(imageRef);
        } catch (error: any) {
             if (error.code !== 'storage/object-not-found') {
                console.error("Error deleting image from storage:", error);
            }
        }
    }

    await deleteDoc(docRef);
}
