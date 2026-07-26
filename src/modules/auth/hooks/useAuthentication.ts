import { useState } from "react";
import type { SignInFormValues, SignUpFormValues } from "../types/auth.types";

const useAuthentication = () => {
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

    /*──3. Sign Up───────────────────────────────────*/
    const handleSignUp = async (data: SignUpFormValues) => {
        try {
            setIsLoading(true);

            console.log(data);

            /**
             * TODO:
             * Firebase Authentication
             * Firebase Storage (Avatar Upload)
             * Save user profile
             */

            await new Promise((resolve) => setTimeout(resolve, 1000));
        } finally {
            setIsLoading(false);
        }
    };

    /*──4. Google Sign In────────────────────────────*/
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
        handleSignUp,
        handleSignInWithGoogle,
    };
};

export default useAuthentication;