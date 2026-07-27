import { auth, db } from "@/firebase/firebaseConfig";
import { sendPasswordResetEmail, signOut, updateProfile } from "firebase/auth";
import { doc, updateDoc } from "firebase/firestore";

// Log out the current user
export const logoutUser = () => {
  return signOut(auth);
};

// Update user data in both Firestore and Firebase Auth
export const updateUserData = async (
  uid: string,
  updates: { nombre?: string; foto?: string },
) => {
  // 1. Update database document in Firestore
  const userRef = doc(db, "users", uid);
  const firestoreData: Record<string, string> = {};
  if (updates.nombre) firestoreData.nombre = updates.nombre;
  if (updates.foto) firestoreData.foto = updates.foto;

  await updateDoc(userRef, firestoreData);

  // 2. Update local session profile in Firebase Auth
  if (auth.currentUser) {
    const authData: Record<string, string> = {};
    if (updates.nombre) authData.displayName = updates.nombre;
    if (updates.foto) authData.photoURL = updates.foto;
    await updateProfile(auth.currentUser, authData);
  }
};

// Send a password reset email
export const requestPasswordReset = (email: string): Promise<void> => {
  return sendPasswordResetEmail(auth, email);
};
