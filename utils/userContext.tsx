import { User } from "firebase/auth";
import { doc, getDoc } from "firebase/firestore";
import { createContext, ReactNode, useEffect, useState } from "react";
import { auth, db } from "../firebase/firebaseConfig";

// Initialize the global user context with default fallback values
export const UserContext = createContext<{
  user: User | null;
  name: string | null;
  isLoggedIn: boolean;
  isLoading: boolean;
  setName: (name: string | null) => void;
  photoUrl: string | null;
  setPhotoUrl: (photoUrl: string | null) => void;
}>({
  user: null,
  name: null,
  isLoggedIn: false,
  isLoading: true,
  setName: () => {},
  photoUrl: null,
  setPhotoUrl: () => {},
});

// Global provider component to manage authentication and profile state across the app
export function UserProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [name, setName] = useState<string | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [photoUrl, setPhotoUrl] = useState<string | null>(null);

  useEffect(() => {
    // Listen for realtime changes to the user's authentication state
    return auth.onAuthStateChanged((user) => {
      let userId = user?.uid;

      if (userId) {
        // Fetch extended profile data from Firestore if the user is signed in
        const docRef = doc(db, "users", userId);
        getDoc(docRef)
          .then((docSnap) => {
            if (docSnap.exists()) {
              const data = docSnap.data();

              // Extract only the first name for cleaner UI personalization
              let firstName = data.nombre?.split(" ")[0] || "";

              setName(firstName);
              setPhotoUrl(data.foto || null);
              // Synchronize core authentication states once verification completes
              setUser(user);
              setIsLoggedIn(!!user);
            } else {
              console.log("No such document!");
              setUser(null);
              setIsLoggedIn(false);
              setName(null);
              setPhotoUrl(null);
              throw new Error(
                "Error, documento de usuario no existe en la base de datos. ",
              );
            }
          })
          .catch((error) => {
            console.error("Error fetching profile:", error);
          })
          .finally(() => {
            setIsLoading(false);
          });
      } else {
        setIsLoading(false);
        setUser(null);
        setIsLoggedIn(false);
        setName(null);
        setPhotoUrl(null);
      }
    });
  }, []);

  return (
    // Expose authentication and profile data to the entire component tree
    <UserContext.Provider
      value={{
        user,
        name,
        isLoggedIn,
        isLoading,
        setName,
        photoUrl,
        setPhotoUrl,
      }}
    >
      {/* Render child components inside the secure provider shell */}
      {children}
    </UserContext.Provider>
  );
}
