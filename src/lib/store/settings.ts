
import { db } from '@/lib/firebase';
import { doc, getDoc, setDoc } from 'firebase/firestore';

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
    const docSnap = await getDoc(settingsDocRef);
    if (docSnap.exists()) {
        return docSnap.data() as SiteSettings;
    }
    return null;
}

export async function saveSettings(settings: SiteSettings): Promise<void> {
    await setDoc(settingsDocRef, settings);
}
