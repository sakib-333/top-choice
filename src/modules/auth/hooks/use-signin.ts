import { useState } from 'react';
import type { SignInFormValues } from '../types/auth.types';

const useSignIn = () => {
    /*──1. States────────────────────────────────────*/
    const [isLoading, setIsLoading] = useState(false);

    /*──2. Sign In───────────────────────────────────*/
    const handleSignIn = async (data: SignInFormValues) => {
        try {
            setIsLoading(true);

            console.log('Sign In:', data);

            /**
             * TODO:
             * Replace this section with Firebase Authentication.
             */

            await new Promise((resolve) => setTimeout(resolve, 1000));
        } finally {
            setIsLoading(false);
        }
    };

    /*──3. Google Sign In────────────────────────────*/
    const handleSignInWithGoogle = async () => {
        try {
            setIsLoading(true);

            console.log('Google Sign In');

            /**
             * TODO:
             * Replace this section with Firebase Google Authentication.
             */

            await new Promise((resolve) => setTimeout(resolve, 1000));
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isLoading,
        handleSignIn,
        handleSignInWithGoogle,
    };
};

export default useSignIn;