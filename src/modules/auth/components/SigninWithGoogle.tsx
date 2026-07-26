import { Button } from "@/components/ui/button"
import useAuthentication from "../hooks/useAuthentication";

const SigninWithGoogle = () => {
    const { handleSignInWithGoogle, isLoading } = useAuthentication();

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
