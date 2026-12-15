import React, { useState } from 'react';
import { LandingPage, StorefrontSessionPayload } from './components/LandingPage';
import { DashboardWorkspace, UserAccountSession } from './components/DashboardWorkspace';

export default function App() {
  const [session, setSession] = useState<UserAccountSession | null>(null);

  const handleProceedToDashboard = (payload: StorefrontSessionPayload) => {
    const isLite = payload.tierId === 'lite_500';
    setSession({
      fullName: payload.fullName,
      email: payload.email,
      rotation: payload.rotation,
      planName: isLite ? 'Virtual Copy Lite' : 'Virtual Copy Pro',
      planPrice: isLite ? '₦500' : '₦1,000',
    });
  };

  const handleSignInExisting = (identifier: string) => {
    const clean = identifier.trim();
    const displayName = clean.includes('@') ? clean.split('@')[0] : clean;
    const emailValue = clean.includes('@')
      ? clean
      : `${clean.toLowerCase().replace(/[^a-z0-9]+/g, '.')}@hermosa.app`;

    setSession({
      fullName: displayName,
      email: emailValue,
      rotation: 'Internal Medicine',
      planName: 'Virtual Copy Pro',
      planPrice: '₦1,000',
    });
  };

  if (!session) {
    return (
      <LandingPage
        onProceedToDashboard={handleProceedToDashboard}
        onSignInExisting={handleSignInExisting}
      />
    );
  }

  return (
    <DashboardWorkspace
      session={session}
      onBackToLanding={() => setSession(null)}
    />
  );
}
