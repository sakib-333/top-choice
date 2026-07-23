import { useState } from 'react';

import type { SignUpFormValues } from '../types/auth.types';

const useSignUp = () => {
    /*──1. States────────────────────────────────────*/
    const [isLoading, setIsLoading] = useState(false);

    /*──2. Sign Up───────────────────────────────────*/
    const handleSignUp = async (data: SignUpFormValues) => {
        try {
            setIsLoading(true);

            console.log(data);

            /**
             * TODO:
             * Firebase Authentication
             * Firebase Storage (Avatar Upload)
             * Save user profile
             */

            await new Promise((resolve) => setTimeout(resolve, 1000));
        } finally {
            setIsLoading(false);
        }
    };

    return {
        isLoading,
        handleSignUp,
    };
};

export default useSignUp;