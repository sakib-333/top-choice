export interface SignInFormValues {
    email: string;
    password: string;
}

export interface SignUpFormValues {
    avatar?: File | string | null;
    firstName: string;
    lastName: string;
    email: string;
    password: string;
    confirmPassword: string;
    phone: string;
}