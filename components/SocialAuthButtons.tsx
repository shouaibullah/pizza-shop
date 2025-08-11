"use client";

import { Button } from "@/components/ui/button";
import { Chrome, Github } from "lucide-react";

interface SocialAuthButtonsProps {
  onGoogleAuth: () => void;
  onGitHubAuth: () => void;
  isLoading?: boolean;
}

export function SocialAuthButtons({ 
  onGoogleAuth, 
  onGitHubAuth, 
  isLoading = false 
}: SocialAuthButtonsProps) {
  return (
    <div className="space-y-3">
      <Button
        type="button"
        variant="outline"
        onClick={onGoogleAuth}
        disabled={isLoading}
        className="w-full social-button hover:social-button-hover"
      >
        <Chrome className="w-4 h-4 mr-2" />
        Continue with Google
      </Button>
      
      <Button
        type="button"
        variant="outline"
        onClick={onGitHubAuth}
        disabled={isLoading}
        className="w-full social-button hover:social-button-hover"
      >
        <Github className="w-4 h-4 mr-2" />
        Continue with GitHub
      </Button>
    </div>
  );
}