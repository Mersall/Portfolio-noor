
'use client';

import { db, storage } from '@/lib/firebase';
import { collection, addDoc, getDocs, doc, updateDoc, deleteDoc, query, where, getDoc } from 'firebase/firestore';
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

    const docRef = await addDoc(projectsCollection, {
        ...rest,
        imageUrl: imageUrl
    });
    return docRef.id;
}


// READ
export async function getProjects(): Promise<Project[]> {
    const querySnapshot = await getDocs(projectsCollection);
    return querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Project));
}


export async function getProject(slug: string): Promise<Project | null> {
    const q = query(projectsCollection, where("slug", "==", slug));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        return null;
    }
    
    const projectDoc = querySnapshot.docs[0];
    return { ...projectDoc.data(), slug: projectDoc.id } as Project;
}

// UPDATE
export async function updateProject(slug: string, projectData: Partial<Project> & { imageFile?: File }) {
    const q = query(projectsCollection, where("slug", "==", slug));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        throw new Error("Project not found");
    }
    const docRef = querySnapshot.docs[0].ref;

    let imageUrl = projectData.imageUrl;
    if (projectData.imageFile) {
        const storageRef = ref(storage, `projects/${slug}/${projectData.imageFile.name}`);
        const snapshot = await uploadBytes(storageRef, projectData.imageFile);
        imageUrl = await getDownloadURL(snapshot.ref);
    }

    const { imageFile, ...rest } = projectData;
    await updateDoc(docRef, {
        ...rest,
        imageUrl: imageUrl,
    });
}


// DELETE
export async function deleteProject(slug: string) {
    const q = query(projectsCollection, where("slug", "==", slug));
    const querySnapshot = await getDocs(q);

    if (querySnapshot.empty) {
        throw new Error("Project not found");
    }
    const docRef = querySnapshot.docs[0].ref;
    
    // Also delete image from storage
    const projectData = querySnapshot.docs[0].data() as Project;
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
