import { createContext, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";
import {
    onAuthStateChanged,
    signOut,
} from "firebase/auth";
import type { User } from "firebase/auth";
import { useQuery } from "convex/react";

import { auth } from "@/lib/firebase";
import { api } from "../../convex/_generated/api";
import type { Doc } from "../../convex/_generated/dataModel";

/*──1. Types────────────────────────────────────────────────────────────*/

type AuthContextValue = {
    user: User | null;
    convexUser: Doc<"users"> | null;
    isAuthLoading: boolean;
    isConvexUserLoading: boolean;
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
    const convexUserResult = useQuery(
        api.users.queries.getUserByFirebaseUid,
        user?.uid ? { firebaseUid: user.uid } : "skip",
    );
    const convexUser = user ? convexUserResult ?? null : null;
    const isConvexUserLoading = Boolean(user) && convexUserResult === undefined;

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
            convexUser,
            isAuthLoading,
            isConvexUserLoading,
            handleLogout,
        }),
        [user, convexUser, isAuthLoading, isConvexUserLoading],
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
