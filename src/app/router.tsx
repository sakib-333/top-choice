import { createBrowserRouter } from "react-router-dom";

/*──1. Layouts──────────────────────────────────*/
import PublicLayout from "@/layouts/PublicLayout";
import AuthLayout from "@/layouts/AuthLayout";
import AdminLayout from "@/layouts/AdminLayout";

/*──2. Public Pages─────────────────────────────*/
import HomePage from "@/modules/home/pages/HomePage";
import AboutPage from "@/modules/about/pages/AboutPage";
import ContactPage from "@/modules/contact/pages/ContactPage";

/*──3. Authentication Pages─────────────────────*/
import SignInPage from "@/modules/auth/pages/SignInPage";
import SignUpPage from "@/modules/auth/pages/SignUpPage";


/*──4. Route Constants──────────────────────────*/
import { ROUTES } from "@/config/routes";
import ProductDetailsPage from "@/modules/products/pages/ProductDetailsPage";
import ProfilePage from "@/modules/profile/pages/ProfilePage";
import EditProfilePage from "@/modules/profile/pages/EditProfilePage";
import UserLayout from "@/layouts/UserLayout";
import ProtectedUserRoute from "@/components/auth/ProtectedUserRoute";
import MyCartPage from "@/modules/my-cart/pages/MyCartPage";
import WishlistPage from "@/modules/wishlist/page/WishlistPage";
import UserOrdersPage from "@/modules/orders/pages/UserOrdersPage";


export const router = createBrowserRouter([
    /*──1. Public Routes────────────────────────*/
    {
        element: <PublicLayout />,
        children: [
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
            {
                path: ROUTES.PRODUCT_DETAILS,
                element: <ProductDetailsPage />,
            }
        ],
    },

    /*──2. Authentication Routes────────────────*/
    {
        element: <AuthLayout />,
        children: [
            {
                path: ROUTES.SIGN_IN,
                element: <SignInPage />,
            },
            {
                path: ROUTES.SIGN_UP,
                element: <SignUpPage />,
            },
        ],
    },

    /*──3. Admin Routes─────────────────────────*/
    {
        path: ROUTES.ADMIN,
        element: <AdminLayout />,
        children: [
            {
                index: true,
                element: <h1>Admin Dashboard</h1>,
            },
            {
                path: ROUTES.ADMIN_PRODUCTS,
                element: <h1>Admin Products</h1>,
            },
            {
                path: ROUTES.ADMIN_USERS,
                element: <h1>Admin Users</h1>,
            },
        ],
    },

    /*──4. General User Routes─────────────────────────*/
    {
        path: ROUTES.USER,
        element: (
            <ProtectedUserRoute>
                <UserLayout />
            </ProtectedUserRoute>
        ),
        children: [
            {
                path: ROUTES.PROFILE,
                element: <ProfilePage />,
            },
            {
                path: ROUTES.EDIT_PROFILE,
                element: <EditProfilePage />,
            },
            {
                path: ROUTES.MY_CART,
                element: <MyCartPage />,
            },
            {
                path: ROUTES.MY_ORDERS,
                element: <UserOrdersPage />,
            },
            {
                path: ROUTES.WISHLIST,
                element: <WishlistPage />,
            },
            {
                path: ROUTES.SETTINGS,
                element: <h1>Settings</h1>,
            }
        ]
    }
]);
