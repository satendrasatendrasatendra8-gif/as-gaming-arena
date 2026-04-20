import { onAuthStateChanged } from "firebase/auth";
import { useEffect } from "react";
import {
  auth,
  createUserWithEmailAndPassword,
  db,
  doc,
  getDoc,
  serverTimestamp,
  setDoc,
  signInWithEmailAndPassword,
  signOut,
} from "../firebase";
import { useAppStore } from "../store";
import type { User } from "../types";

const ADMIN_EMAILS = [
  "admin@asgaming.com",
  "satendrasatendrasatendra@gmail.com",
  "your-email@gmail.com",
];

export function useAuthListener() {
  const setUser = useAppStore((s) => s.setUser);
  const setLoading = useAppStore((s) => s.setLoading);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, async (firebaseUser) => {
      if (firebaseUser) {
        try {
          const userDoc = await getDoc(doc(db, "users", firebaseUser.uid));
          if (userDoc.exists()) {
            const data = userDoc.data();
            setUser({
              uid: firebaseUser.uid,
              name: data.name ?? "",
              email: data.email ?? firebaseUser.email ?? "",
              coins: data.coins ?? 0,
              isAdmin:
                data.isAdmin ??
                ADMIN_EMAILS.includes((firebaseUser.email ?? "").toLowerCase()),
              createdAt: data.createdAt?.toDate?.() ?? null,
            });
          } else {
            setUser(null);
          }
        } catch {
          setUser(null);
        }
      } else {
        setUser(null);
      }
      setLoading(false);
    });
    return unsub;
  }, [setUser, setLoading]);
}

export function useAuth() {
  const user = useAppStore((s) => s.user);
  const loading = useAppStore((s) => s.loading);
  const setUser = useAppStore((s) => s.setUser);

  async function signIn(email: string, password: string): Promise<void> {
    const cred = await signInWithEmailAndPassword(auth, email, password);
    const userDoc = await getDoc(doc(db, "users", cred.user.uid));
    if (userDoc.exists()) {
      const data = userDoc.data();
      setUser({
        uid: cred.user.uid,
        name: data.name ?? "",
        email: data.email ?? email,
        coins: data.coins ?? 0,
        isAdmin: data.isAdmin ?? ADMIN_EMAILS.includes(email.toLowerCase()),
        createdAt: data.createdAt?.toDate?.() ?? null,
      });
    }
  }

  async function signUp(
    email: string,
    password: string,
    name: string,
  ): Promise<void> {
    const cred = await createUserWithEmailAndPassword(auth, email, password);
    const isAdmin = ADMIN_EMAILS.includes(email.toLowerCase());
    const userData: Omit<User, "createdAt"> & {
      createdAt: ReturnType<typeof serverTimestamp>;
    } = {
      uid: cred.user.uid,
      name,
      email,
      coins: 100,
      isAdmin,
      createdAt: serverTimestamp(),
    };
    await setDoc(doc(db, "users", cred.user.uid), userData);
    setUser({
      uid: cred.user.uid,
      name,
      email,
      coins: 100,
      isAdmin,
      createdAt: new Date(),
    });
  }

  async function logout(): Promise<void> {
    await signOut(auth);
    setUser(null);
  }

  return { user, loading, signIn, signUp, logout };
}
