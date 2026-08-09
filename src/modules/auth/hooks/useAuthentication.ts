import { useState } from "react";
import { FirebaseError } from "firebase/app";
import { useLocation, useNavigate } from "react-router-dom";

import type { SignInFormValues, SignUpFormValues } from "../types/auth.types";
import {
    handleSignInWithEmailAndPassword,
    handleSignInWithGoogle as signInWithGoogle,
    handleSignUpWithEmailAndPassword,
} from "../services/auth.service";
import { useMutation } from "convex/react";
import { api } from "../../../../convex/_generated/api";

type AuthLocationState = {
    redirectTo?: string;
};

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
    const ensureUser = useMutation(api.users.mutations.ensureUser);
    const location = useLocation();

    const redirectTo =
        (location.state as AuthLocationState | null)?.redirectTo ?? "/";

    const handleSignIn = async (data: SignInFormValues) => {
        try {
            setIsLoading(true);
            setError(null);

            await handleSignInWithEmailAndPassword(data.email, data.password);
            navigate(redirectTo);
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

            const userCredential = await handleSignUpWithEmailAndPassword(data.email, data.password);
            await ensureUser({
                avatar: data.avatar,
                firebaseUid: userCredential.user.uid,
                firstName: data.firstName,
                lastName: data.lastName,
                email: data.email,
                phone: data.phone,
            });
            navigate(redirectTo);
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

            const userCredential = await signInWithGoogle();
            await ensureUser({
                avatar: userCredential.user.photoURL || "",
                firstName: userCredential.user.displayName?.split(" ")[0] || "",
                lastName: userCredential.user.displayName?.split(" ")[1] || "",
                email: userCredential.user.email || "",
                phone: userCredential.user.phoneNumber || "",
                firebaseUid: userCredential.user.uid,
            });
            navigate(redirectTo);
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
