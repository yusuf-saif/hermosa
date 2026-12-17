import React, { useState } from 'react';
import { LandingPage, StorefrontSessionPayload } from './components/LandingPage';
import { DashboardWorkspace } from './components/DashboardWorkspace';
import { Account, TierId, activate, createAccount, loadAccount, saveAccount } from './services/account';

export default function App() {
  const [account, setAccountState] = useState<Account | null>(() => loadAccount());

  const setAccount = (acc: Account | null) => {
    saveAccount(acc);
    setAccountState(acc);
  };

  // Sign up is free: it creates an inactive account and opens the dashboard in preview mode.
  const handleSignUp = (payload: StorefrontSessionPayload) => {
    setAccount(
      createAccount({
        fullName: payload.fullName,
        email: payload.email,
        rotation: payload.rotation,
        tierId: payload.tierId,
      }),
    );
  };

  // Sign in restores the stored account on this device; unknown accounts start in preview mode.
  const handleSignIn = (identifier: string) => {
    const clean = identifier.trim().toLowerCase();
    const stored = loadAccount();
    if (stored && (stored.email === clean || stored.fullName.toLowerCase() === clean)) {
      setAccount(stored);
      return;
    }
    const isEmail = clean.includes('@');
    setAccount(
      createAccount({
        fullName: isEmail ? clean.split('@')[0] : identifier.trim(),
        email: isEmail ? clean : `${clean.replace(/[^a-z0-9]+/g, '.')}@hermosa.app`,
        rotation: 'Internal Medicine',
      }),
    );
  };

  const handlePaid = (tierId: TierId, reference: string) => {
    if (account) setAccount(activate(account, tierId, reference));
  };

  if (!account) {
    return <LandingPage onProceedToDashboard={handleSignUp} onSignInExisting={handleSignIn} />;
  }

  return (
    <DashboardWorkspace
      account={account}
      onPaid={handlePaid}
      onBackToLanding={() => setAccountState(null)}
      onSignOut={() => setAccount(null)}
    />
  );
}
