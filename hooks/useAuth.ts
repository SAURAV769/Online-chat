
import { useState, useEffect } from 'react';
import { onAuthStateChanged, signInAnonymously } from 'firebase/auth';
import type { User as FirebaseUser } from 'firebase/auth';
import { auth } from '../services/firebase';
import { User } from '../types';

// A simple way to generate random display names for anonymous users
const adjectives = ["Agile", "Bright", "Clever", "Daring", "Eager", "Flying", "Giant", "Happy", "Jolly", "Keen"];
const nouns = ["Panda", "Tiger", "Eagle", "Lion", "Shark", "Wolf", "Fox", "Bear", "Hawk", "Koala"];

const generateRandomName = () => {
    const adj = adjectives[Math.floor(Math.random() * adjectives.length)];
    const noun = nouns[Math.floor(Math.random() * nouns.length)];
    const num = Math.floor(Math.random() * 100);
    return `${adj} ${noun} ${num}`;
};

export const useAuth = () => {
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (firebaseUser: FirebaseUser | null) => {
            if (firebaseUser) {
                const displayName = firebaseUser.displayName || sessionStorage.getItem(`displayName_${firebaseUser.uid}`) || generateRandomName();
                
                if (!firebaseUser.displayName) {
                    sessionStorage.setItem(`displayName_${firebaseUser.uid}`, displayName);
                }

                setUser({
                    uid: firebaseUser.uid,
                    displayName: displayName
                });
            } else {
                signInAnonymously(auth).catch((error) => {
                    console.error("Anonymous sign-in failed:", error);
                });
            }
            setLoading(false);
        });

        return () => unsubscribe();
    }, []);

    return { user, loading };
};
