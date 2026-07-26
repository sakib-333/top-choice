import { useState } from "react";
import { FirebaseError } from "firebase/app";
import { useNavigate } from "react-router-dom";

import type { SignInFormValues, SignUpFormValues } from "../types/auth.types";
import {
    handleSignInWithEmailAndPassword,
    handleSignInWithGoogle as signInWithGoogle,
    handleSignUpWithEmailAndPassword,
} from "../services/auth.service";

const getAuthErrorMessage = (error: unknown) => {
    if (error instanceof FirebaseError) {
        return error.message;
    }

    return "Something went wrong. Please try again.";
};

const useAuthentication = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const navigate = useNavigate();

    const handleSignIn = async (data: SignInFormValues) => {
        try {
            setIsLoading(true);
            setError(null);

            await handleSignInWithEmailAndPassword(data.email, data.password);
            navigate("/");
        } catch (error) {
            const message = getAuthErrorMessage(error);
            setError(message);
            console.error("Sign in failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignUp = async (data: SignUpFormValues) => {
        try {
            setIsLoading(true);
            setError(null);

            await handleSignUpWithEmailAndPassword(data.email, data.password);
            navigate("/");
        } catch (error) {
            const message = getAuthErrorMessage(error);
            setError(message);
            console.error("Sign up failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleSignInWithGoogle = async () => {
        try {
            setIsLoading(true);
            setError(null);

            await signInWithGoogle();
            navigate("/");
        } catch (error) {
            const message = getAuthErrorMessage(error);
            setError(message);
            console.error("Google sign in failed:", error);
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isLoading,
        error,
        handleSignIn,
        handleSignUp,
        handleSignInWithGoogle,
    };
};

export default useAuthentication;
