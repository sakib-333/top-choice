import {
    GoogleAuthProvider,
    createUserWithEmailAndPassword,
    signInWithEmailAndPassword,
    signInWithPopup,
} from 'firebase/auth';

import { auth } from '@/lib/firebase';

const googleProvider = new GoogleAuthProvider();

/*──1. Email & Password Sign Up────────────────────────────*/
export const handleSignUpWithEmailAndPassword = async (
    email: string,
    password: string
) => {
    return await createUserWithEmailAndPassword(auth, email, password);
};

/*──2. Email & Password Sign In────────────────────────────*/
export const handleSignInWithEmailAndPassword = async (
    email: string,
    password: string
) => {
    return await signInWithEmailAndPassword(auth, email, password);
};

/*──3. Google Sign In──────────────────────────────────────*/
export const handleSignInWithGoogle = async () => {
    return await signInWithPopup(auth, googleProvider);
};