// Mock data for authentication and user profile
import { AuthMode } from '@/types/auth';

export const mockStore = {};

export const mockQuery = {
  user: {
    getCurrentUser: {
      id: "user_123",
      firstName: "John",
      lastName: "Doe", 
      email: "john.doe@example.com",
      imageUrl: "https://i.pravatar.cc/150?img=1",
      createdAt: "2024-01-15T10:30:00Z" as const,
      lastSignInAt: "2024-01-20T14:22:00Z" as const,
      emailVerified: true as const
    }
  }
};

export const mockRootProps = {
  authMode: AuthMode.SIGN_IN,
  redirectUrl: "/dashboard",
  showSocialProviders: true as const,
  enableSignUp: true as const
};