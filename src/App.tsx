import { useEffect, useState } from 'react';
import { db, WorkspaceProfile } from './db/db';
import { LandingPage } from './components/LandingPage';

export default function App() {
  const [profile, setProfile] = useState<WorkspaceProfile | null | undefined>(undefined);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    db.profile
      .get('active_profile')
      .then((p) => setProfile(p ?? null))
      .catch((err) => {
        console.error(err);
        setErrorMsg(err instanceof Error ? err.message : 'Failed to load local workspace');
        setProfile(null);
      });
  }, []);

  if (errorMsg) {
    return (
      <div className="min-h-screen bg-[#FAF9F6] p-6 text-slate-900">
        <div className="mx-auto max-w-lg rounded-2xl border border-red-200 bg-white p-6">
          <p className="text-xs font-bold uppercase text-red-700">Startup Notice</p>
          <p className="mt-2 text-sm text-slate-700">{errorMsg}</p>
        </div>
      </div>
    );
  }

  if (profile === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-slate-600">
        Loading Hermosa...
      </div>
    );
  }

  if (!profile) {
    return <LandingPage onSetupComplete={(saved) => setProfile(saved)} />;
  }

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <header className="border-b border-slate-200/80 bg-white">
        <div className="mx-auto flex max-w-5xl items-center justify-between px-5 py-4">
          <div className="flex items-baseline gap-2.5">
            <span className="font-editorial italic text-2xl font-semibold text-slate-950">Hermosa</span>
            <span className="text-xs font-medium text-slate-500">
              {profile.fullName} • {profile.rotation}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setProfile(null)}
            className="rounded-xl border border-slate-300 px-3 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
          >
            Edition & Setup
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-5 py-10">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-sky-700">Workspace Ready</p>
          <h1 className="mt-1 text-2xl font-bold text-slate-950">Welcome, {profile.fullName}</h1>
          <p className="mt-2 text-sm text-slate-600">
            Selected Edition: <strong className="text-slate-900">{profile.edition}</strong> • Starting Rotation:{' '}
            <strong className="text-slate-900">{profile.rotation}</strong>
          </p>
        </div>
      </main>
    </div>
  );
}
