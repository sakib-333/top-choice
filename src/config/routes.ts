export const ROUTES = {
    /*──1. Public────────────────────────────────*/
    HOME: "/",
    ABOUT: "/about",
    CONTACT: "/contact",
    PRODUCT_DETAILS: '/products/:productId',

    /*──2. Authentication────────────────────────*/
    SIGN_IN: "/signin",
    SIGN_UP: "/signup",

    /*──3. Admin─────────────────────────────────*/
    ADMIN: "/admin",
    ADMIN_PRODUCTS: "products",
    ADMIN_USERS: "users",

    /*──4. General User Routes─────────────────────────*/
    USER: "/user",
    MY_CART: "/user/cart",
    MESSAGES: "/user/messages",
    MY_ORDERS: "/user/orders",
} as const;