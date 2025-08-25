

import { db } from '@/lib/firebase';
import { collection, addDoc, serverTimestamp, query, orderBy, getDocs, FirestoreError, doc, updateDoc, deleteDoc } from 'firebase/firestore';

export interface ContactMessage {
  id?: string;
  name: string;
  email: string;
  message: string;
  createdAt: any;
  read: boolean;
}

const messagesCollection = collection(db, 'messages');

export async function submitContactForm(data: { name: string, email: string, message: string }) {
  try {
    await addDoc(messagesCollection, {
      ...data,
      createdAt: serverTimestamp(),
      read: false,
    });
  } catch (error) {
    console.error("Error submitting contact form: ", error);
    throw new Error("Could not submit the form to Firestore.");
  }
}

export async function getMessages(): Promise<ContactMessage[]> {
    try {
        const q = query(messagesCollection, orderBy('createdAt', 'desc'));
        const querySnapshot = await getDocs(q);
        return querySnapshot.docs.map(doc => ({ ...doc.data(), id: doc.id } as ContactMessage));
    } catch (error) {
        if (error instanceof FirestoreError && error.code === 'failed-precondition') {
            throw new Error("Firestore is not enabled. Please create a Firestore database in your Firebase console.");
        }
        console.error("Error fetching messages: ", error);
        throw new Error("Could not fetch messages from Firestore.");
    }
}

export async function updateMessageReadStatus(messageId: string, read: boolean): Promise<void> {
    try {
        const messageDocRef = doc(db, 'messages', messageId);
        await updateDoc(messageDocRef, { read });
    } catch (error) {
        console.error("Error updating message read status: ", error);
        throw new Error("Could not update the message in Firestore.");
    }
}


export async function deleteMessage(messageId: string): Promise<void> {
    try {
        const messageDocRef = doc(db, 'messages', messageId);
        await deleteDoc(messageDocRef);
    } catch (error) {
        console.error("Error deleting message: ", error);
        throw new Error("Could not delete the message from Firestore.");
    }
}
