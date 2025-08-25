
import { db } from '@/lib/firebase';
import { collection, getDocs, doc, query, where, getDoc, FirestoreError } from 'firebase/firestore';
import type { Project } from '@/lib/data';

const projectsCollection = collection(db, 'projects');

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
