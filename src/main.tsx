import "./index.css"

import ReactDOM from "react-dom/client";
import { RouterProvider } from "react-router-dom";

import { router } from "./app/router";
import { AuthProvider } from "./context/AuthContext";
import { ConvexProvider } from "convex/react";
import { convex } from "./lib/convex";
import { Toaster } from "sonner";

ReactDOM.createRoot(document.getElementById("root")!).render(
    <ConvexProvider client={convex}>
        <AuthProvider>
            <RouterProvider router={router} />
        </AuthProvider>
        <Toaster />
    </ConvexProvider>
);
