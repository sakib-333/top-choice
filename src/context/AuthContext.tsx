import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
    onAuthStateChanged,
    signOut,
} from "firebase/auth";
import type { User } from "firebase/auth";

import { auth } from "@/lib/firebase";

/*──1. Types────────────────────────────────────────────────────────────*/

type AuthContextValue = {
    user: User | null;
    isAuthLoading: boolean;
    handleLogout: () => Promise<void>;
};

type AuthProviderProps = {
    children: ReactNode;
};

/*──2. Context──────────────────────────────────────────────────────────*/

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

/*──3. Provider─────────────────────────────────────────────────────────*/

export const AuthProvider = ({ children }: AuthProviderProps) => {
    const [user, setUser] = useState<User | null>(null);
    const [isAuthLoading, setIsAuthLoading] = useState(true);

    /*──3.1 Authentication Listener────────────────────────────────────*/

    useEffect(() => {
        const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
            setUser(currentUser);
            setIsAuthLoading(false);
        });

        return unsubscribe;
    }, []);

    /*──3.2 Logout─────────────────────────────────────────────────────*/

    const handleLogout = async () => {
        try {
            await signOut(auth);
        } catch (error) {
            console.error("Logout failed:", error);
            throw error;
        }
    };

    /*──3.3 Context Value──────────────────────────────────────────────*/

    const value = useMemo(
        () => ({
            user,
            isAuthLoading,
            handleLogout,
        }),
        [user, isAuthLoading],
    );

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );
};

/*──4. Custom Hook──────────────────────────────────────────────────────*/

export const useAuth = () => {
    const context = useContext(AuthContext);

    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }

    return context;
};