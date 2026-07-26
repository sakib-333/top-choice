import { useState, useRef } from 'react';
import { useForm } from 'react-hook-form';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Spinner } from '@/components/ui/spinner';

import type { SignUpFormValues } from '../types/auth.types';
import { useImageUpload } from '@/hooks/useImageUpload';
import { Link } from 'react-router-dom';

import { Camera } from 'lucide-react';
import SigninWithGoogle from '../components/SigninWithGoogle';
import useAuthentication from '../hooks/useAuthentication';

const SignUpPage = () => {
  /*──1. States────────────────────────────────────*/
  const [avatarPreview, setAvatarPreview] = useState<string>('');

  /*──2. Avatar Input Ref────────────────────────────*/
  const fileInputRef = useRef<HTMLInputElement>(null);

  /*──3. React Hook Form───────────────────────────*/
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors },
  } = useForm<SignUpFormValues>({
    defaultValues: {
      avatar: null,
      firstName: '',
      lastName: '',
      email: '',
      password: '',
      confirmPassword: '',
      phone: '',
    },
  });

  /*──3. Custom Hook───────────────────────────────*/
  const { error, handleSignUp, isLoading } = useAuthentication();
  const { handleUploadImage, loading: isUploadingImage } = useImageUpload();

  const password = watch('password');

  /*──4. Avatar Change─────────────────────────────*/
  const handleAvatarChange = async (
    event: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = event.target.files?.[0] ?? null;

    if (!file) return;

    setAvatarPreview(URL.createObjectURL(file));

    const imageUrl = await handleUploadImage(file);

    if (imageUrl) {
      setValue('avatar', imageUrl);
      setAvatarPreview(imageUrl);
    } else {
      setValue('avatar', null);
      setAvatarPreview('');
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-muted/40 px-4 py-10">
      <Card className="w-full max-w-lg">
        {/*──1. Header────────────────────────────────*/}
        <CardHeader className="space-y-2 text-center">
          <CardTitle className="text-3xl font-bold">
            Create Account
          </CardTitle>

          <p className="text-sm text-muted-foreground">
            Fill up the information below to create your account.
          </p>
        </CardHeader>

        {/*──2. Form Content──────────────────────────*/}
        <CardContent>
          <form
            onSubmit={handleSubmit(handleSignUp)}
            className="space-y-5"
          >
            {/*──2.1 Avatar────────────────────────────*/}
            <div className="flex flex-col items-center gap-4">
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="group rounded-full focus:outline-none"
                disabled={isUploadingImage}
              >
                <Avatar className="relative h-28 w-28 cursor-pointer border-2 border-dashed border-border transition-all duration-200 group-hover:border-primary">
                  {avatarPreview ? (
                    <AvatarImage
                      src={avatarPreview}
                      alt="Avatar Preview"
                      className="object-cover"
                    />
                  ) : (
                    <AvatarFallback className="bg-muted">
                      <Camera className="h-8 w-8 text-muted-foreground" />
                    </AvatarFallback>
                  )}

                  {/* Loading Overlay */}
                  {isUploadingImage && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 rounded-full">
                      <Spinner className="h-8 w-8 text-white" />
                    </div>
                  )}

                  {/* Camera Badge */}
                  <div className="absolute bottom-1 right-1 flex h-8 w-8 items-center justify-center rounded-full border bg-background shadow-sm">
                    <Camera className="h-4 w-4" />
                  </div>
                </Avatar>
              </button>

              <input
                ref={fileInputRef}
                type="file"
                accept=".jpg,.jpeg,.png"
                className="hidden"
                onChange={handleAvatarChange}
                disabled={isUploadingImage}
              />

              <p className="text-center text-xs text-muted-foreground">
                Click the avatar to upload an image.
              </p>
            </div>

            {/*──2.2 Name──────────────────────────────*/}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label>First Name</Label>

                <Input
                  placeholder="First Name"
                  {...register('firstName', {
                    required: 'First name is required',
                  })}
                />

                {errors.firstName && (
                  <p className="text-sm text-destructive">
                    {errors.firstName.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label>Last Name</Label>

                <Input
                  placeholder="Last Name"
                  {...register('lastName', {
                    required: 'Last name is required',
                  })}
                />

                {errors.lastName && (
                  <p className="text-sm text-destructive">
                    {errors.lastName.message}
                  </p>
                )}
              </div>
            </div>

            {/*──2.3 Email─────────────────────────────*/}
            <div className="space-y-2">
              <Label>Email</Label>

              <Input
                type="email"
                placeholder="Email"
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

            {/*──2.4 Phone─────────────────────────────*/}
            <div className="space-y-2">
              <Label>Phone Number</Label>

              <Input
                placeholder="Phone Number"
                {...register('phone', {
                  required: 'Phone number is required',
                })}
              />

              {errors.phone && (
                <p className="text-sm text-destructive">
                  {errors.phone.message}
                </p>
              )}
            </div>

            {/*──2.5 Password──────────────────────────*/}
            <div className="space-y-2">
              <Label>Password</Label>

              <Input
                type="password"
                placeholder="Password"
                {...register('password', {
                  required: 'Password is required',
                  minLength: {
                    value: 6,
                    message: 'Minimum 6 characters',
                  },
                })}
              />

              {errors.password && (
                <p className="text-sm text-destructive">
                  {errors.password.message}
                </p>
              )}
            </div>

            {/*──2.6 Confirm Password──────────────────*/}
            <div className="space-y-2">
              <Label>Confirm Password</Label>

              <Input
                type="password"
                placeholder="Confirm Password"
                {...register('confirmPassword', {
                  required: 'Confirm password is required',
                  validate: (value) =>
                    value === password || 'Passwords do not match',
                })}
              />

              {errors.confirmPassword && (
                <p className="text-sm text-destructive">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            {/*──2.7 Submit────────────────────────────*/}
            <Button
              className="w-full"
              type="submit"
              disabled={isLoading || isUploadingImage}
            >
              {isLoading ? 'Creating Account...' : isUploadingImage ? 'Uploading Image...' : 'Create Account'}
            </Button>

            {error && (
              <p className="text-sm text-destructive">
                {error}
              </p>
            )}
          </form>

          {/*──3. Divider─────────────────────────────*/}
          <div className="my-6 flex items-center gap-3">
            <div className="h-px flex-1 bg-border" />

            <span className="text-xs text-muted-foreground uppercase">
              OR
            </span>

            <div className="h-px flex-1 bg-border" />
          </div>

          {/*──4. Google──────────────────────────────*/}
          <SigninWithGoogle />

          {/*──5. Footer──────────────────────────────*/}
          <p className="mt-6 text-center text-sm text-muted-foreground">
            Already have an account?{' '}
            <Link
              to="/signin"
              className="font-medium text-primary hover:underline"
            >
              Sign In
            </Link>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default SignUpPage;
