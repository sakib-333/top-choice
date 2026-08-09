import { useAuth } from "@/context/AuthContext";
import { useCallback } from "react";
import { useLocation, useNavigate } from "react-router-dom";

export function useRequireAuth() {
    const { user } = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const requireAuth = useCallback(
        async (action: () => void | Promise<void>) => {
            if (!user) {
                navigate("/signin", {
                    state: {
                        redirectTo: location.pathname,
                    },
                });

                return;
            }

            await action();
        },
        [user, navigate, location],
    );

    return requireAuth;
}