
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc, FirestoreError } from 'firebase/firestore';

export type SiteSettings = {
  heroHeadline: string;
  aboutMeText: string;
  linkedinUrl: string;
  email: string;
  colorPrimary: string;
  colorBackground: string;
  colorAccent: string;
}

const settingsDocRef = doc(db, 'settings', 'site');

export async function getSettings(): Promise<SiteSettings | null> {
    try {
        const docSnap = await getDoc(settingsDocRef);
        if (docSnap.exists()) {
            return docSnap.data() as SiteSettings;
        }
        return null;
    } catch (error) {
        if (error instanceof FirestoreError && (error.code === 'failed-precondition' || error.code === 'unavailable')) {
             throw new Error("Firestore is not enabled or available. Please create a Firestore database in your Firebase console and ensure you are online.");
        }
        console.error("Error fetching settings: ", error);
        throw new Error("Could not fetch settings from Firestore.");
    }
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
    await setDoc(settingsDocRef, settings);
}
