import { useForm } from 'react-hook-form';

import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

import useSignIn from '../hooks/use-signin';
import type { SignInFormValues } from '../types/auth.types';
import { Link } from 'react-router-dom';

const SignInPage = () => {
  /*──1. React Hook Form───────────────────────────*/
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormValues>({
    defaultValues: {
      email: '',
      password: '',
    },
  });

  /*──2. Custom Hook───────────────────────────────*/
  const { handleSignIn, handleSignInWithGoogle, isLoading } = useSignIn();

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4">
      <Card className="w-full max-w-md">
        {/*──1. Header────────────────────────────────*/}
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-3xl font-bold">
            Sign In
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Welcome back! Please sign in to continue.
          </p>
        </CardHeader>

        {/*──2. Form Content──────────────────────────*/}
        <CardContent>
          <form
            onSubmit={handleSubmit(handleSignIn)}
            className="space-y-5"
          >
            {/*──2.1 Email────────────────────────────*/}
            <div className="space-y-2">
              <Label htmlFor="email">
                Email
              </Label>

              <Input
                id="email"
                type="email"
                placeholder="Enter your email"
                {...register('email', {
                  required: 'Email is required',
                })}
              />

              {errors.email && (
                <p className="text-sm text-destructive">
                  {errors.email.message}
                </p>
              )}
            </div>

            {/*──2.2 Password─────────────────────────*/}
            <div className="space-y-2">
              <Label htmlFor="password">
                Password
              </Label>

              <Input
                id="password"
                type="password"
                placeholder="Enter your password"
                {...register('password', {
                  required: 'Password is required',
                })}
              />

              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/*──2.3 Sign In Button───────────────────*/}
            <Button
              type="submit"
              className="w-full"
              disabled={isLoading}
            >
              {isLoading ? 'Signing In...' : 'Sign In'}
            </Button>
          </form>

          {/*──3. Divider─────────────────────────────*/}
          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-border" />

            <span className="text-xs uppercase text-muted-foreground">
              OR
            </span>

            <div className="h-px flex-1 bg-border" />
          </div>

          {/*──4. Google Sign In──────────────────────*/}
          <Button
            type="button"
            variant="outline"
            className="w-full"
            disabled={isLoading}
            onClick={handleSignInWithGoogle}
          >
            Sign in with Google
          </Button>

          {/*──5. Footer──────────────────────────────*/}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Don't have an account?{' '}
            <Link
              to="/signup"
              className="font-medium text-primary hover:underline"
            >
              Sign Up
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignInPage;