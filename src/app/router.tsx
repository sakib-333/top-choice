import { createBrowserRouter } from "react-router-dom";

import HomePage from "@/modules/home/pages/HomePage";
import AboutPage from "@/modules/about/pages/AboutPage";
import ContactPage from "@/modules/contact/pages/ContactPage";

import { ROUTES } from "@/config/routes";

export const router = createBrowserRouter([
    {
        path: ROUTES.HOME,
        element: <HomePage />,
    },
    {
        path: ROUTES.ABOUT,
        element: <AboutPage />,
    },
    {
        path: ROUTES.CONTACT,
        element: <ContactPage />,
    },
]);