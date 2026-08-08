import React from "react";
import { Link } from "react-router-dom";
import moment from "moment";
import {
  User,
  Mail,
  Phone,
  Calendar,
  Clock,
  Edit,
  CheckCircle2,
  Shield,
} from "lucide-react";

import { useAuth } from "@/context/AuthContext";
import { ROUTES } from "@/config/routes";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Spinner } from "@/components/ui/spinner";
import AppBreadcrumb from "@/components/AppBreadcrumb";

/*──1. Profile Page Component───────────────────────────────*/
const ProfilePage: React.FC = () => {
  const { convexUser, isConvexUserLoading } = useAuth();

  /*──1.1 Loading State──────────────────────────────────*/
  if (isConvexUserLoading) {
    return (
      <div className="w-full min-h-screen bg-background flex items-center justify-center">
        <Spinner className="text-primary" />
      </div>
    );
  }

  /*──1.2 Empty / Missing User State────────────────────*/
  if (!convexUser) {
    return (
      <div className="w-full min-h-[60vh] flex items-center justify-center bg-background px-4">
        <div className="text-center max-w-md">
          <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-muted flex items-center justify-center">
            <User className="w-6 h-6 text-muted-foreground" />
          </div>

          <h2 className="text-xl font-bold text-foreground">
            Profile not found
          </h2>

          <p className="mt-2 text-sm leading-6 text-muted-foreground">
            We couldn't find the profile information associated with
            your account.
          </p>
        </div>
      </div>
    );
  }

  /*──1.3 Formatted Date Values─────────────────────────*/
  const memberSinceFormatted = convexUser.createdAt
    ? moment(convexUser.createdAt).format("MMMM D, YYYY")
    : null;

  const memberSinceAgo = convexUser.createdAt
    ? moment(convexUser.createdAt).fromNow()
    : null;

  const dateOfBirthFormatted = convexUser.dateOfBirth
    ? moment(convexUser.dateOfBirth).format("MMMM D, YYYY")
    : null;

  const fullName = [
    convexUser.firstName,
    convexUser.lastName,
  ]
    .filter(Boolean)
    .join(" ");

  const initials = `${convexUser.firstName?.[0] ?? ""}${convexUser.lastName?.[0] ?? ""
    }`;

  const breadcrumbItems = [
    { label: "Home", path: ROUTES.HOME },
    { label: "Profile" },
  ];

  return (
    <div className="w-full min-h-screen bg-background">
      <div className="w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 md:pt-8">
        {/*──0. Navigation Breadcrumb──────────────────────────*/}
        <AppBreadcrumb items={breadcrumbItems} />
        {/*──2. Profile Identity Section────────────────────────*/}
        <section className="flex flex-col lg:flex-row lg:items-center justify-between gap-8 pb-8 md:pb-10 border-b border-border">
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 md:gap-6">
            {/*──Avatar──────────────────────────────────*/}
            <div className="relative shrink-0 w-fit mx-auto sm:mx-0">
              <Avatar className="h-24 w-24 md:h-28 md:w-28 border border-border bg-muted shadow-sm">
                <AvatarImage
                  src={convexUser.avatar}
                  alt={fullName || "Profile avatar"}
                  className="object-cover"
                />

                <AvatarFallback className="text-2xl font-bold bg-primary text-primary-foreground">
                  {initials || (
                    <User className="w-8 h-8" />
                  )}
                </AvatarFallback>
              </Avatar>

              <div
                className="absolute right-0 bottom-1 w-7 h-7 rounded-full bg-background border border-border flex items-center justify-center shadow-sm"
                title="Verified account"
              >
                <CheckCircle2 className="w-4 h-4 text-primary" />
              </div>
            </div>

            {/*──Profile Identity────────────────────────*/}
            <div className="text-center sm:text-left min-w-0">
              <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                <h1 className="text-2xl md:text-3xl font-bold tracking-tight text-foreground">
                  {fullName || "Unnamed User"}
                </h1>

                <Badge
                  variant="secondary"
                  className="w-fit mx-auto sm:mx-0 capitalize"
                >
                  {convexUser.userType ?? "General User"}
                </Badge>
              </div>

              <div className="mt-2 flex items-center justify-center sm:justify-start gap-2 text-sm text-muted-foreground">
                <Mail className="w-4 h-4 shrink-0" />

                <span className="truncate">
                  {convexUser.email ||
                    "No email available"}
                </span>
              </div>

              <div className="mt-3 flex items-center justify-center sm:justify-start gap-2 text-sm">
                <CheckCircle2 className="w-4 h-4 text-primary" />

                <span className="font-medium text-primary">
                  Verified Account
                </span>
              </div>
            </div>
          </div>

          {/*──Edit Profile─────────────────────────────────*/}
          <Button
            variant="outline"
            className="w-full sm:w-auto"
          >
            <Link
              to={ROUTES.EDIT_PROFILE}
              className="flex items-center justify-center gap-2"
            >
              <Edit className="w-4 h-4" />
              Edit Profile
            </Link>
          </Button>
        </section>

        {/*──3. Account Information─────────────────────────────*/}
        <section className="pt-8 md:pt-10">
          <div className="mb-6">
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-primary">
              Profile
            </p>

            <h2 className="mt-1 text-xl md:text-2xl font-bold text-foreground">
              Account information
            </h2>

            <p className="mt-1.5 text-sm leading-6 text-muted-foreground">
              Your personal, contact, and account information.
            </p>
          </div>

          {/*──Profile Details───────────────────────────────*/}
          <div className="border-y border-border divide-y divide-border">
            <ProfileDetailRow
              icon={<User className="w-4 h-4" />}
              label="First Name"
              value={convexUser.firstName || "Not provided"}
            />

            <ProfileDetailRow
              icon={<User className="w-4 h-4" />}
              label="Last Name"
              value={convexUser.lastName || "Not provided"}
            />

            <ProfileDetailRow
              icon={<Mail className="w-4 h-4" />}
              label="Email Address"
            >
              <span
                className="font-medium text-foreground break-all"
                title={convexUser.email}
              >
                {convexUser.email || "Not provided"}
              </span>
            </ProfileDetailRow>

            <ProfileDetailRow
              icon={<Phone className="w-4 h-4" />}
              label="Phone Number"
              value={convexUser.phone || "Not provided"}
            />

            <ProfileDetailRow
              icon={<User className="w-4 h-4" />}
              label="Gender"
            >
              <span className="font-medium text-foreground capitalize">
                {convexUser.gender || "Not specified"}
              </span>
            </ProfileDetailRow>

            <ProfileDetailRow
              icon={<Calendar className="w-4 h-4" />}
              label="Date of Birth"
              value={
                dateOfBirthFormatted ||
                "Not specified"
              }
            />

            <ProfileDetailRow
              icon={<Clock className="w-4 h-4" />}
              label="Member Since"
            >
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-end gap-1 sm:gap-2">
                <span className="font-medium text-foreground">
                  {memberSinceFormatted ||
                    "Not available"}
                </span>

                {memberSinceAgo && (
                  <span className="text-xs font-medium text-muted-foreground">
                    {memberSinceAgo}
                  </span>
                )}
              </div>
            </ProfileDetailRow>

            <ProfileDetailRow
              icon={<Shield className="w-4 h-4" />}
              label="Account Role"
            >
              <Badge
                variant="secondary"
                className="uppercase"
              >
                {convexUser.userType ?? "General"}
              </Badge>
            </ProfileDetailRow>
          </div>
        </section>
      </div>
    </div>
  );
};

/*──4. Reusable Profile Detail Row──────────────────────────*/
type ProfileDetailRowProps = {
  icon: React.ReactNode;
  label: string;
  value?: React.ReactNode;
  children?: React.ReactNode;
};

const ProfileDetailRow: React.FC<ProfileDetailRowProps> = ({
  icon,
  label,
  value,
  children,
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-[220px_1fr] gap-2 sm:gap-6 py-5">
      <div className="flex items-center gap-3 text-sm font-medium text-muted-foreground">
        <span className="shrink-0">
          {icon}
        </span>

        <span>{label}</span>
      </div>

      <div className="sm:text-right text-sm min-w-0">
        {children ?? (
          <span className="font-medium text-foreground">
            {value}
          </span>
        )}
      </div>
    </div>
  );
};

export default ProfilePage;