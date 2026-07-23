import { Button } from "@/components/ui/button"
import useSignIn from "../hooks/useSignin";

const SigninWithGoogle = () => {
    const { handleSignInWithGoogle, isLoading } = useSignIn();

    return (
        <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={isLoading}
            onClick={handleSignInWithGoogle}
        >
            Sign in with Google
        </Button>
    )
}

export default SigninWithGoogle