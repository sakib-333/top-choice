import type { ReactNode } from "react";
import { Navigate, Outlet, useLocation } from "react-router-dom";
import { ROUTES } from "@/config/routes";
import { useAuth } from "@/context/AuthContext";
import { Spinner } from "../ui/spinner";

type ProtectedUserRouteProps = {
    children?: ReactNode;
};

const ProtectedUserRoute = ({ children }: ProtectedUserRouteProps) => {
    const { user, isAuthLoading } = useAuth();
    const location = useLocation();

    if (isAuthLoading) {
        return (
            <div className="flex min-h-screen items-center justify-center">
                <Spinner />
            </div>
        );
    }

    if (!user) {
        return (
            <Navigate
                to={ROUTES.SIGN_IN}
                replace
                state={{ from: location }}
            />
        );
    }

    return children ?? <Outlet />;
};

export default ProtectedUserRoute;
