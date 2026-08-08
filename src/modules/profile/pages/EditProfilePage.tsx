import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useMutation } from "convex/react";
import { useForm } from "react-hook-form";
import {
  ArrowLeft,
  Camera,
  Loader2,
  Save,
  User,
  Mail,
  Phone,
  Calendar,
} from "lucide-react";

import { api } from "../../../../convex/_generated/api";
import { useAuth } from "@/context/AuthContext";
import { useImageUpload } from "@/hooks/useImageUpload";
import { ROUTES } from "@/config/routes";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Spinner } from "@/components/ui/spinner";

/*──1. Types & Interfaces─────────────────────────────────*/
interface ProfileFormValues {
  firstName: string;
  lastName: string;
  phone: string;
  dateOfBirth: string;
  gender: "male" | "female" | "other" | "";
}

/*──2. Edit Profile Page Component────────────────────────*/
const EditProfilePage: React.FC = () => {
  const navigate = useNavigate();

  const {
    convexUser,
    isConvexUserLoading,
  } = useAuth();

  const updateUserMutation = useMutation(
    api.users.mutations.updateUser
  );

  const {
    handleUploadImage,
    loading: isUploadingImage,
  } = useImageUpload();

  /*──2.1 Local Avatar & Feedback State────────────────*/
  const [avatar, setAvatar] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  /*──2.2 React Hook Form Setup─────────────────────────*/
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: {
      errors,
      isSubmitting,
    },
  } = useForm<ProfileFormValues>({
    defaultValues: {
      firstName: "",
      lastName: "",
      phone: "",
      dateOfBirth: "",
      gender: "",
    },
  });

  const selectedGender = watch("gender");
  const firstName = watch("firstName");
  const lastName = watch("lastName");

  /*──2.3 Reset / Populate Form Values─────────────────*/
  useEffect(() => {
    if (!convexUser) {
      return;
    }

    reset({
      firstName: convexUser.firstName || "",
      lastName: convexUser.lastName || "",
      phone: convexUser.phone || "",
      dateOfBirth: convexUser.dateOfBirth || "",
      gender: convexUser.gender || "",
    });

    setAvatar(convexUser.avatar || "");
  }, [convexUser, reset]);

  /*──2.4 Avatar Upload Handler─────────────────────────*/
  const handleAvatarChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) {
      return;
    }

    try {
      const imageUrl = await handleUploadImage(file);

      if (imageUrl) {
        setAvatar(imageUrl);
      }
    } catch (error) {
      console.error("Avatar upload failed", error);
    }
  };

  /*──2.5 Form Submit Handler───────────────────────────*/
  const onSubmit = async (data: ProfileFormValues) => {
    if (!convexUser) {
      return;
    }

    setErrorMsg("");

    try {
      await updateUserMutation({
        userId: convexUser._id,
        firstName: data.firstName.trim(),
        lastName: data.lastName.trim(),
        phone: data.phone.trim() || undefined,
        dateOfBirth: data.dateOfBirth || undefined,
        gender:
          (
            data.gender as
            | "male"
            | "female"
            | "other"
          ) || undefined,
        avatar: avatar || undefined,
      });

      navigate(ROUTES.PROFILE);
    } catch (error) {
      console.error("Failed to update profile", error);

      setErrorMsg(
        "Failed to save changes. Please try again."
      );
    }
  };

  /*──2.6 Loading State─────────────────────────────────*/
  if (isConvexUserLoading) {
    return (
      <div className="w-full min-h-screen bg-background flex items-center justify-center">
        <Spinner className="text-primary" />  
      </div>
    );
  }

  /*──2.7 Missing User State────────────────────────────*/
  if (!convexUser) {
    return (
      <div className="w-full min-h-[60vh] bg-background flex items-center justify-center px-4">
        <div className="text-center max-w-md">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <User className="w-6 h-6 text-muted-foreground" />
          </div>

          <h2 className="text-xl font-bold text-foreground">
            Profile not found
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            We couldn't find the profile information
            associated with your account.
          </p>

          <Button
            type="button"
            variant="outline"
            className="mt-5"
            onClick={() => navigate(ROUTES.PROFILE)}
          >
            Back to Profile
          </Button>
        </div>
      </div>
    );
  }

  /*──3. Render─────────────────────────────────────────*/
  return (
    <div className="w-full min-h-screen bg-background animate-in fade-in duration-300">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 md:py-12">
        {/*──3.1 Page Header────────────────────────────────*/}
        <header className="flex items-start gap-4 pb-8 md:pb-10 border-b border-border">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => navigate(ROUTES.PROFILE)}
            className="rounded-full shrink-0"
            aria-label="Back to profile"
          >
            <ArrowLeft className="w-4 h-4" />
          </Button>

          <div className="min-w-0">
            <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
              Edit Profile
            </h1>

            <p className="mt-1 text-sm leading-6 text-muted-foreground">
              Update your personal information and
              profile preferences.
            </p>
          </div>
        </header>

        {/*──3.2 Form───────────────────────────────────────*/}
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="w-full"
        >
          {/*──4. Profile Photo─────────────────────────*/}
          <section className="py-8 md:py-10 border-b border-border">
            <div className="flex flex-col sm:flex-row sm:items-center gap-6">
              <div className="relative w-fit shrink-0 mx-auto sm:mx-0">
                <Avatar className="h-24 w-24 md:h-28 md:w-28 border border-border bg-muted shadow-sm">
                  <AvatarImage
                    src={avatar}
                    alt="Profile avatar"
                    className="object-cover"
                  />

                  <AvatarFallback className="bg-primary text-primary-foreground text-xl font-bold">
                    {firstName?.[0]}
                    {lastName?.[0]}
                  </AvatarFallback>
                </Avatar>

                <label
                  htmlFor="avatar-upload"
                  className="absolute right-0 bottom-0 flex h-9 w-9 items-center justify-center rounded-full border border-border bg-background text-foreground shadow-sm cursor-pointer transition-colors hover:bg-accent hover:text-accent-foreground"
                  title="Change profile photo"
                >
                  {isUploadingImage ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Camera className="w-4 h-4" />
                  )}
                </label>

                <input
                  id="avatar-upload"
                  type="file"
                  accept="image/*"
                  onChange={handleAvatarChange}
                  disabled={
                    isUploadingImage ||
                    isSubmitting
                  }
                  className="hidden"
                />
              </div>

              <div className="text-center sm:text-left">
                <h2 className="text-base font-semibold text-foreground">
                  Profile photo
                </h2>

                <p className="mt-1 text-sm leading-6 text-muted-foreground max-w-md">
                  Upload a clear photo to
                  personalize your profile.
                  Click the camera icon to
                  select a new image.
                </p>

                {isUploadingImage && (
                  <div className="mt-2 inline-flex items-center gap-2 text-xs font-medium text-muted-foreground">
                    <Loader2 className="w-3.5 h-3.5 animate-spin" />
                    Uploading image...
                  </div>
                )}
              </div>
            </div>
          </section>

          {/*──5. Personal Information──────────────────*/}
          <section className="py-8 md:py-10 border-b border-border">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Personal
              </p>

              <h2 className="mt-1 text-xl font-bold text-foreground">
                Personal information
              </h2>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Update your name and basic
                personal details.
              </p>
            </div>

            <div className="space-y-6">
              {/* First Name & Last Name */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <Label htmlFor="firstName">
                    First Name
                    <span
                      className="ml-1 text-destructive"
                      aria-hidden="true"
                    >
                      *
                    </span>
                  </Label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />

                    <Input
                      id="firstName"
                      placeholder="Enter first name"
                      className="pl-9"
                      aria-invalid={
                        !!errors.firstName
                      }
                      {...register(
                        "firstName",
                        {
                          required:
                            "First name is required",
                        }
                      )}
                    />
                  </div>

                  {errors.firstName && (
                    <p
                      className="text-xs font-medium text-destructive"
                      role="alert"
                    >
                      {
                        errors
                          .firstName
                          .message
                      }
                    </p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="lastName">
                    Last Name
                    <span
                      className="ml-1 text-destructive"
                      aria-hidden="true"
                    >
                      *
                    </span>
                  </Label>

                  <div className="relative">
                    <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />

                    <Input
                      id="lastName"
                      placeholder="Enter last name"
                      className="pl-9"
                      aria-invalid={
                        !!errors.lastName
                      }
                      {...register(
                        "lastName",
                        {
                          required:
                            "Last name is required",
                        }
                      )}
                    />
                  </div>

                  {errors.lastName && (
                    <p
                      className="text-xs font-medium text-destructive"
                      role="alert"
                    >
                      {
                        errors
                          .lastName
                          .message
                      }
                    </p>
                  )}
                </div>
              </div>

              {/* Date of Birth */}
              <div className="space-y-2">
                <Label htmlFor="dateOfBirth">
                  Date of Birth
                </Label>

                <div className="relative">
                  <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />

                  <Input
                    id="dateOfBirth"
                    type="date"
                    className="pl-9"
                    {...register(
                      "dateOfBirth"
                    )}
                  />
                </div>
              </div>

              {/* Gender */}
              <div className="space-y-2">
                <Label htmlFor="gender">
                  Gender
                </Label>

                <Select
                  value={selectedGender}
                  onValueChange={(value) =>
                    setValue(
                      "gender",
                      value as
                      | "male"
                      | "female"
                      | "other",
                      {
                        shouldDirty:
                          true,
                      }
                    )
                  }
                >
                  <SelectTrigger
                    id="gender"
                    className="w-full"
                  >
                    <SelectValue placeholder="Select gender" />
                  </SelectTrigger>

                  <SelectContent>
                    <SelectItem value="male">
                      Male
                    </SelectItem>

                    <SelectItem value="female">
                      Female
                    </SelectItem>

                    <SelectItem value="other">
                      Other
                    </SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </section>

          {/*──6. Contact Information───────────────────*/}
          <section className="py-8 md:py-10 border-b border-border">
            <div className="mb-6">
              <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
                Contact
              </p>

              <h2 className="mt-1 text-xl font-bold text-foreground">
                Contact information
              </h2>

              <p className="mt-1 text-sm leading-6 text-muted-foreground">
                Manage the contact information
                associated with your profile.
              </p>
            </div>

            <div className="space-y-6">
              {/* Email */}
              <div className="space-y-2">
                <div className="flex items-center justify-between gap-3">
                  <Label htmlFor="email">
                    Email Address
                  </Label>

                  <span className="text-xs text-muted-foreground">
                    Read only
                  </span>
                </div>

                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />

                  <Input
                    id="email"
                    value={
                      convexUser.email ||
                      ""
                    }
                    disabled
                    className="pl-9 bg-muted text-muted-foreground cursor-not-allowed"
                  />
                </div>

                <p className="text-xs leading-5 text-muted-foreground">
                  Your email address cannot
                  be changed from this page.
                </p>
              </div>

              {/* Phone */}
              <div className="space-y-2">
                <Label htmlFor="phone">
                  Phone Number
                </Label>

                <div className="relative">
                  <Phone className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground pointer-events-none" />

                  <Input
                    id="phone"
                    type="tel"
                    placeholder="Enter phone number"
                    className="pl-9"
                    {...register(
                      "phone"
                    )}
                  />
                </div>
              </div>
            </div>
          </section>

          {/*──7. Error Feedback────────────────────────*/}
          {errorMsg && (
            <div
              className="mt-6 rounded-md border border-destructive/30 bg-destructive/10 px-4 py-3 text-sm font-medium text-destructive"
              role="alert"
            >
              {errorMsg}
            </div>
          )}

          {/*──8. Form Actions──────────────────────────*/}
          <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-end gap-3 pt-8">
            <Button
              type="button"
              variant="outline"
              className="w-full sm:w-auto"
              onClick={() =>
                navigate(ROUTES.PROFILE)
              }
              disabled={
                isSubmitting ||
                isUploadingImage
              }
            >
              Cancel
            </Button>

            <Button
              type="submit"
              className="w-full sm:w-auto gap-2"
              disabled={
                isSubmitting ||
                isUploadingImage
              }
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Saving...
                </>
              ) : (
                <>
                  <Save className="w-4 h-4" />
                  Save Changes
                </>
              )}
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default EditProfilePage;