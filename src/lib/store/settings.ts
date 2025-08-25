
import { db, storage } from '@/lib/firebase';
import { doc, getDoc, setDoc, FirestoreError } from 'firebase/firestore';
import { ref, uploadBytes, getDownloadURL } from 'firebase/storage';

export type SiteSettings = {
  heroHeadline: string;
  aboutMeText: string;
  linkedinUrl: string;
  instagramUrl?: string;
  behanceUrl?: string;
  email: string;
  
  aboutMeImageUrl?: string;
  resumeUrl?: string;

  colorPrimary: string;
  colorBackground: string;
  colorAccent: string;
}

export type SiteSettingsFormData = SiteSettings & {
    aboutMeImageFile?: File;
    resumeFile?: File;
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

export async function saveSettings(settings: SiteSettingsFormData): Promise<void> {
    const { aboutMeImageFile, resumeFile, ...settingsData } = settings;

    if (aboutMeImageFile) {
        const storageRef = ref(storage, 'settings/aboutMeImage');
        const snapshot = await uploadBytes(storageRef, aboutMeImageFile);
        settingsData.aboutMeImageUrl = await getDownloadURL(snapshot.ref);
    }

    if (resumeFile) {
        const storageRef = ref(storage, 'settings/resume.pdf');
        const snapshot = await uploadBytes(storageRef, resumeFile);
        settingsData.resumeUrl = await getDownloadURL(snapshot.ref);
    }
    
    await setDoc(settingsDocRef, settingsData);
}
