import { OAuthCallback } from '@/components/auth/oauth-callback';

export const metadata = {
  title: 'Authentication - BookMe.Ph',
  description: 'Completing authentication process',
};

export default function AuthCallbackPage() {
  return <OAuthCallback />;
}
