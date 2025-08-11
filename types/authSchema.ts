// Type definitions for authentication and user profile
import { AuthProvider, ProfileSection, AuthMode } from './auth';

// Props types (data passed to components)
export interface LoginPageProps {
  mode?: AuthMode;
  redirectUrl?: string;
  showSocialProviders?: boolean;
}

export interface UserProfileProps {
  user: ClerkUser;
  onProfileUpdate?: (user: ClerkUser) => void;
}

export interface AuthFormProps {
  mode: AuthMode;
  onSubmit: (data: AuthFormData) => void;
  isLoading?: boolean;
  error?: string;
}

// Store types (global state data)
export interface AuthState {
  isAuthenticated: boolean;
  user: ClerkUser | null;
  isLoading: boolean;
  error: string | null;
}

// Query types (API response data)
export interface ClerkUser {
  id: string;
  firstName: string;
  lastName: string;
  email: string;
  imageUrl: string;
  createdAt: string;
  lastSignInAt: string;
  emailVerified: boolean;
}

export interface AuthFormData {
  email: string;
  password: string;
  firstName?: string;
  lastName?: string;
}

export interface ProfileUpdateData {
  firstName: string;
  lastName: string;
  email: string;
}