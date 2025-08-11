"use client";

import { useState } from "react";
import { useAuth, useSignIn, useSignUp } from "@clerk/nextjs";
import { toast } from "sonner";
import { AuthForm } from "./AuthForm";
import { UserProfileCard } from "./UserProfileCard";
import { AuthLayout } from "./AuthLayout";
import { AuthMode } from "@/types/auth";
import { AuthFormData, ProfileUpdateData } from "@/types/authSchema";

export function AuthPage() {
  const auth = useAuth();
  const { signIn, setActive } = useSignIn();
  const { signUp, setActive: setActiveSignUp } = useSignUp();
  
  const [authMode, setAuthMode] = useState<AuthMode>(AuthMode.SIGN_IN);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>("");

  const handleFormSubmit = async (data: AuthFormData) => {
    setIsLoading(true);
    setError("");

    try {
      if (authMode === AuthMode.SIGN_IN) {
        const result = await signIn?.create({
          identifier: data.email,
          password: data.password,
        });

        if (result?.status === "complete") {
          await setActive?.({ session: result.createdSessionId }) || {};
          toast.success("Signed in successfully!");
        }
      } else {
        const result = await signUp?.create({
          emailAddress: data.email,
          password: data.password,
          firstName: data.firstName,
          lastName: data.lastName,
        });

        if (result?.status === "complete") {
          await setActiveSignUp({ session: result.createdSessionId });
          toast.success("Account created successfully!");
        } else {
          // Handle email verification if needed
          toast.info("Please check your email to verify your account.");
        }
      }
    } catch (err: any) {
      console.error("Authentication error:", err);
      setError(err.errors?.[0]?.message || "Authentication failed. Please try again.");
      toast.error("Authentication failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleSocialAuth = async (provider: 'google' | 'github') => {
    setIsLoading(true);
    setError("");

    try {
      await signIn?.authenticateWithRedirect({
        strategy: `oauth_${provider}`,
        redirectUrl: "/",
        redirectUrlComplete: "/",
      });
    } catch (err: any) {
      console.error("Social auth error:", err);
      setError("Social authentication failed. Please try again.");
      toast.error("Social authentication failed. Please try again.");
      setIsLoading(false);
    }
  };

  const handleProfileUpdate = async (data: ProfileUpdateData) => {
    try {
      await auth.user?.update({
        firstName: data.firstName,
        lastName: data.lastName,
      });
      toast.success("Profile updated successfully!");
    } catch (err: any) {
      console.error("Profile update error:", err);
      toast.error("Failed to update profile. Please try again.");
    }
  };

  const handleSignOut = async () => {
    try {
      await signOut();
      toast.success("Signed out successfully!");
    } catch (err: any) {
      console.error("Sign out error:", err);
      toast.error("Failed to sign out. Please try again.");
    }
  };

  if (auth.isSignedIn && auth.user) {
    const clerkUser = {
      id: auth.user.id,
      firstName: auth.user.firstName || "",
      lastName: auth.user.lastName || "",
      email: auth.user.emailAddresses[0]?.emailAddress || "",
      imageUrl: auth.user.imageUrl,
      createdAt: auth.user.createdAt?.toISOString() || new Date().toISOString(),
      lastSignInAt: auth.user.lastSignInAt?.toISOString() || new Date().toISOString(),
      emailVerified: auth.user.emailAddresses[0]?.verification?.status === "verified",
    };

    return (
      <AuthLayout title="User Profile" subtitle="Manage your account settings">
        <UserProfileCard
          user={clerkUser}
          onProfileUpdate={handleProfileUpdate}
          onSignOut={handleSignOut}
          isUpdating={isLoading}
        />
      </AuthLayout>
    );
  }

  return (
    <AuthLayout>
      <AuthForm
        mode={authMode}
        onSubmit={handleFormSubmit}
        onSocialAuth={handleSocialAuth}
        onModeChange={setAuthMode}
        isLoading={isLoading}
        error={error}
      />
    </AuthLayout>
  );
}
