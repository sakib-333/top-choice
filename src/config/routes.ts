export const ROUTES = {
    /*──1. Public────────────────────────────────*/
    HOME: "/",
    ABOUT: "/about",
    CONTACT: "/contact",

    /*──2. Authentication────────────────────────*/
    SIGN_IN: "/signin",
    SIGN_UP: "/signup",

    /*──3. Admin─────────────────────────────────*/
    ADMIN: "/admin",
    ADMIN_PRODUCTS: "products",
    ADMIN_USERS: "users",
} as const;