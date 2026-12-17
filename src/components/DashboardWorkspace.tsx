import React, { useEffect, useState } from 'react';
import {
  ArrowLeft,
  Lock,
  LogOut,
  BookOpen,
  Check,
  Download,
  FileText,
  FolderOpen,
  Globe,
  GraduationCap,
  Layers,
  Plus,
  Search,
  Smartphone,
  Sparkles,
} from 'lucide-react';
import {
  ClerkingCase,
  INITIAL_CASES,
  MNEMONICS,
  RESOURCE_SHEETS,
  STUDY_TOPICS,
  WorkspaceTab,
} from '../data/workspaceData';
import { Account, TierId, TIERS, isActive } from '../services/account';
import { PaywallModal } from './PaywallModal';


interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed' }>;
}

interface DashboardWorkspaceProps {
  account: Account;
  onPaid: (tierId: TierId, reference: string) => void;
  onBackToLanding: () => void;
  onSignOut: () => void;
}

/** Shows a feature preview behind a lock until the subscription is active. */
const LockedGate: React.FC<{
  locked: boolean;
  title: string;
  description: string;
  onUnlock: () => void;
  children: React.ReactNode;
}> = ({ locked, title, description, onUnlock, children }) => {
  if (!locked) return <>{children}</>;
  return (
    <div className="relative">
      <div aria-hidden className="pointer-events-none max-h-[520px] select-none overflow-hidden blur-[3px] [mask-image:linear-gradient(#000_55%,transparent)]">
        {children}
      </div>
      <div className="absolute inset-0 flex items-center justify-center p-4">
        <div className="max-w-sm rounded-3xl border border-plum-200 bg-white/95 p-6 text-center shadow-xl backdrop-blur">
          <span className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-plum-700 text-white">
            <Lock className="h-5 w-5" />
          </span>
          <h3 className="mt-3 font-editorial text-2xl font-semibold text-slate-950">{title}</h3>
          <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{description}</p>
          <button
            type="button"
            onClick={onUnlock}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-plum-700 px-5 py-3 text-xs font-bold text-white transition hover:bg-plum-800"
          >
            Unlock from {TIERS.lite_500.price}/month
          </button>
        </div>
      </div>
    </div>
  );
};

export const DashboardWorkspace: React.FC<DashboardWorkspaceProps> = ({
  account,
  onPaid,
  onBackToLanding,
  onSignOut,
}) => {
  const session = account;
  const active = isActive(account);
  const plan = TIERS[account.subscription.tierId];
  const [paywall, setPaywall] = useState<{ open: boolean; reason?: string }>({ open: false });
  const [justActivated, setJustActivated] = useState(false);
  const requirePaid = (reason: string, action: () => void) => {
    if (active) action();
    else setPaywall({ open: true, reason });
  };
  const [activeTab, setActiveTab] = useState<WorkspaceTab>('clerking');
  const [launchMode, setLaunchMode] = useState<'phone' | 'web'>('web');
  const [installPromptEvent, setInstallPromptEvent] =
    useState<BeforeInstallPromptEvent | null>(null);
  const [installBanner, setInstallBanner] = useState<string | null>(null);

  // Clerking tab state
  const [cases, setCases] = useState<ClerkingCase[]>(INITIAL_CASES);
  const [selectedCaseId, setSelectedCaseId] = useState<string>(INITIAL_CASES[0].id);
  const [showNewCaseForm, setShowNewCaseForm] = useState(false);
  const [newPatientLabel, setNewPatientLabel] = useState('');
  const [newChiefComplaint, setNewChiefComplaint] = useState('');
  const [newHistorySummary, setNewHistorySummary] = useState('');
  const [newWardSummary, setNewWardSummary] = useState('');

  // Mnemonics & Study search/filter state
  const [mnemonicQuery, setMnemonicQuery] = useState('');
  const [selectedStudyId, setSelectedStudyId] = useState<string>(STUDY_TOPICS[0].id);
  const [revealedCheckIds, setRevealedCheckIds] = useState<Record<string, boolean>>({});

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPromptEvent(e as BeforeInstallPromptEvent);
    };
    window.addEventListener('beforeinstallprompt', handler);
    return () => window.removeEventListener('beforeinstallprompt', handler);
  }, []);

  const handleDownloadToPhone = async () => {
    setLaunchMode('phone');
    if (installPromptEvent) {
      await installPromptEvent.prompt();
      const choice = await installPromptEvent.userChoice;
      if (choice.outcome === 'accepted') {
        setInstallBanner(
          'Hermosa is being added to your phone. You can open it anytime from your home screen.'
        );
      } else {
        setInstallBanner(
          'Install prompt closed. You can also add Hermosa from your browser menu or use the Web Version right here.'
        );
      }
      setInstallPromptEvent(null);
      return;
    }

    setInstallBanner(
      'Download to Phone: On Android browser, tap the menu (⋮) and choose "Install app" or "Add to Home screen". On iPhone Safari, tap Share (↑) and choose "Add to Home Screen".'
    );
  };

  const handleUseWebVersion = () => {
    setLaunchMode('web');
    setInstallBanner(
      'Web Version active on your device. Switch across Clerking, Mnemonics, Study, and Resources below.'
    );
  };

  const activeCase = cases.find((c) => c.id === selectedCaseId) || cases[0];

  const handleCreateCase = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPatientLabel.trim() || !newChiefComplaint.trim()) return;
    const created: ClerkingCase = {
      id: `case-${Date.now()}`,
      patientLabel: newPatientLabel.trim(),
      rotation: session.rotation,
      chiefComplaint: newChiefComplaint.trim(),
      historySummary:
        newHistorySummary.trim() || 'History details recorded during clinical clerking.',
      wardSummary:
        newWardSummary.trim() || 'Active ward follow-up and clinical notes in progress.',
      updatedAt: 'Just now',
    };
    setCases((prev) => [created, ...prev]);
    setSelectedCaseId(created.id);
    setNewPatientLabel('');
    setNewChiefComplaint('');
    setNewHistorySummary('');
    setNewWardSummary('');
    setShowNewCaseForm(false);
    setActiveTab('clerking');
  };

  const filteredMnemonics = MNEMONICS.filter((m) => {
    const q = mnemonicQuery.trim().toLowerCase();
    if (!q) return true;
    return (
      m.code.toLowerCase().includes(q) ||
      m.title.toLowerCase().includes(q) ||
      m.breakdown.toLowerCase().includes(q) ||
      m.rotation.toLowerCase().includes(q)
    );
  });

  const activeStudyTopic =
    STUDY_TOPICS.find((s) => s.id === selectedStudyId) || STUDY_TOPICS[0];

  const toggleStudyCheck = (id: string) => {
    setRevealedCheckIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const navTabs: { id: WorkspaceTab; label: string; icon: React.ReactNode }[] = [
    { id: 'clerking', label: 'Clerking', icon: <Layers className="h-4 w-4" /> },
    { id: 'mnemonics', label: 'Mnemonics', icon: <BookOpen className="h-4 w-4" /> },
    { id: 'study', label: 'Study', icon: <GraduationCap className="h-4 w-4" /> },
    { id: 'resources', label: 'Resources', icon: <FolderOpen className="h-4 w-4" /> },
  ];

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-slate-900 antialiased">
      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/90 bg-white/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <div className="flex items-center gap-3">
            <img src="/brand/wordmark-plum.png" alt="Hermosa" className="h-6 w-auto sm:h-7" />
            {active ? (
              <span className="hidden rounded-full bg-plum-50 px-3 py-0.5 text-[11px] font-bold text-plum-800 ring-1 ring-plum-200 sm:inline-block">
                {plan.name} • {plan.price}/mo
              </span>
            ) : (
              <span className="hidden items-center gap-1 rounded-full bg-amber-50 px-3 py-0.5 text-[11px] font-bold text-amber-900 ring-1 ring-amber-200 sm:inline-flex">
                <Lock className="h-3 w-3" /> Preview mode
              </span>
            )}
          </div>

          <div className="flex items-center gap-2.5">
            <span className="hidden text-xs font-medium text-slate-600 md:inline">
              {session.fullName} ({session.rotation})
            </span>
            <button
              type="button"
              onClick={onBackToLanding}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <ArrowLeft className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Landing Page</span>
            </button>
            <button
              type="button"
              onClick={onSignOut}
              className="inline-flex items-center gap-1.5 rounded-full border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-800 transition hover:bg-slate-50"
            >
              <LogOut className="h-3.5 w-3.5" /> <span className="hidden sm:inline">Sign out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-8 sm:px-6">
        {/* Dashboard Hub Card: Download to Phone + Web Version */}
        <section className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-sm sm:p-7">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-center">
            <div>
              {active ? (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-[11px] font-bold text-emerald-800 ring-1 ring-emerald-200">
                  <Sparkles className="h-3.5 w-3.5 text-emerald-600" />
                  Virtual Copy Active • {plan.name}
                </div>
              ) : (
                <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900 ring-1 ring-amber-200">
                  <Lock className="h-3.5 w-3.5 text-amber-700" />
                  Account created • Not activated yet
                </div>
              )}
              <h1 className="mt-2.5 font-editorial text-3xl font-semibold text-slate-950 sm:text-4xl">
                Welcome, {session.fullName}
              </h1>
              <p className="mt-1 text-xs text-slate-600 sm:text-sm">
                {session.email} • Active Rotation:{' '}
                <strong className="font-semibold text-slate-900">{session.rotation}</strong>
              </p>
            </div>

            {/* Primary Dashboard Actions: Download to Phone & Web Version */}
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => requirePaid('Activate to install Hermosa on your phone', handleDownloadToPhone)}
                className="inline-flex items-center gap-2 rounded-2xl bg-slate-950 px-5 py-3.5 text-xs font-bold text-white shadow-sm transition hover:bg-slate-800"
              >
                <Smartphone className="h-4 w-4 text-sky-400" />
                Download to Phone
                <Download className="h-3.5 w-3.5 text-slate-300" />
              </button>

              <button
                type="button"
                onClick={handleUseWebVersion}
                className={`inline-flex items-center gap-2 rounded-2xl border px-5 py-3.5 text-xs font-bold transition ${
                  launchMode === 'web'
                    ? 'border-sky-600 bg-sky-50/80 text-sky-950'
                    : 'border-slate-300 bg-white text-slate-900 hover:bg-slate-50'
                }`}
              >
                <Globe className="h-4 w-4 text-sky-700" />
                Web Version
                {launchMode === 'web' && (
                  <span className="rounded-full bg-sky-700 px-2 py-0.5 text-[10px] font-bold text-white">
                    Active
                  </span>
                )}
              </button>
            </div>
          </div>

          {!active && (
            <div className="mt-5 flex flex-col gap-3 rounded-2xl bg-plum-700 p-4 text-white sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div>
                <p className="text-sm font-bold">You’re in preview mode</p>
                <p className="mt-0.5 text-xs text-plum-100">
                  Look around every tab. Choose a plan to start clerking, studying and installing Hermosa on your phone.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setPaywall({ open: true })}
                className="shrink-0 rounded-xl bg-white px-4 py-2.5 text-xs font-bold text-plum-800 transition hover:bg-plum-50"
              >
                Activate — from {TIERS.lite_500.price}/mo
              </button>
            </div>
          )}

          {justActivated && (
            <div className="mt-5 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-900">
              Payment received — your {plan.name} is active. Everything is unlocked.
            </div>
          )}

          {installBanner && (
            <div className="mt-5 flex items-start justify-between gap-4 rounded-2xl border border-sky-200 bg-sky-50/90 px-4 py-3 text-xs text-sky-950">
              <p className="leading-relaxed">{installBanner}</p>
              <button
                type="button"
                onClick={() => setInstallBanner(null)}
                className="shrink-0 font-bold text-sky-800 hover:text-sky-950"
              >
                Dismiss
              </button>
            </div>
          )}

          {/* 4 E-Version Tabs Bar */}
          <div className="mt-7 border-t border-slate-100 pt-5">
            <p className="mb-3 text-[11px] font-bold uppercase tracking-wider text-slate-400">
              E-Version Workspace Tabs
            </p>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {navTabs.map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    className={`flex items-center justify-center gap-2 rounded-2xl border px-4 py-3 text-xs font-bold transition ${
                      isActive
                        ? 'border-slate-950 bg-slate-950 text-white shadow-sm'
                        : 'border-slate-200 bg-[#FAF8F5] text-slate-800 hover:border-slate-300 hover:bg-slate-100'
                    }`}
                  >
                    <span className={isActive ? 'text-sky-400' : 'text-sky-700'}>
                      {tab.icon}
                    </span>
                    <span>{tab.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* TAB 1: CLERKING */}
        {activeTab === 'clerking' && (
          <LockedGate locked={!active} title="Start clerking patients" description="Structured biodata, presenting complaint, history and ward summaries — saved on your device." onUnlock={() => setPaywall({ open: true })}>
          <section className="grid gap-6 lg:grid-cols-12">
            {/* Case List */}
            <div className="space-y-3 lg:col-span-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-bold text-slate-950">
                  Patient Clerkings ({cases.length})
                </h2>
                <button
                  type="button"
                  onClick={() => requirePaid('Activate to start clerking patients', () => setShowNewCaseForm((prev) => !prev))}
                  className="inline-flex items-center gap-1 rounded-xl bg-slate-950 px-3 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                >
                  <Plus className="h-3.5 w-3.5" /> New Case
                </button>
              </div>

              {showNewCaseForm && (
                <form
                  onSubmit={handleCreateCase}
                  className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm"
                >
                  <p className="text-xs font-bold text-slate-950">Add Clerking Entry</p>
                  <input
                    type="text"
                    required
                    value={newPatientLabel}
                    onChange={(e) => setNewPatientLabel(e.target.value)}
                    placeholder="Patient label (e.g. 34F • Female Medical)"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    required
                    value={newChiefComplaint}
                    onChange={(e) => setNewChiefComplaint(e.target.value)}
                    placeholder="Presenting complain & duration"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                  <textarea
                    rows={2}
                    value={newHistorySummary}
                    onChange={(e) => setNewHistorySummary(e.target.value)}
                    placeholder="History of present complain & notes..."
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                  <input
                    type="text"
                    value={newWardSummary}
                    onChange={(e) => setNewWardSummary(e.target.value)}
                    placeholder="Ward summary / next step"
                    className="w-full rounded-xl border border-slate-300 px-3 py-2 text-xs"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setShowNewCaseForm(false)}
                      className="rounded-lg px-3 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-100"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="rounded-lg bg-slate-950 px-3.5 py-1.5 text-xs font-bold text-white hover:bg-slate-800"
                    >
                      Save Case
                    </button>
                  </div>
                </form>
              )}

              <div className="space-y-2.5">
                {cases.map((item) => {
                  const selected = item.id === activeCase?.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedCaseId(item.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        selected
                          ? 'border-slate-950 bg-white shadow-md ring-1 ring-slate-950'
                          : 'border-slate-200 bg-white/80 hover:bg-white'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-xs font-bold text-slate-950">
                          {item.patientLabel}
                        </span>
                        <span className="text-[10px] font-medium text-slate-400">
                          {item.updatedAt}
                        </span>
                      </div>
                      <p className="mt-1 line-clamp-2 text-xs text-slate-600">
                        {item.chiefComplaint}
                      </p>
                      <span className="mt-2 inline-block rounded-md bg-sky-50 px-2 py-0.5 text-[10px] font-semibold text-sky-800">
                        {item.rotation}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Active Case Detail Sheet */}
            <div className="lg:col-span-8">
              {activeCase && (
                <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <span className="text-[11px] font-bold uppercase tracking-wider text-sky-700">
                        Clerking Sheet • {activeCase.rotation}
                      </span>
                      <h3 className="mt-0.5 font-editorial text-2xl font-semibold text-slate-950">
                        {activeCase.patientLabel}
                      </h3>
                    </div>
                    <span className="rounded-full bg-[#FAF8F5] px-3 py-1 text-xs font-medium text-slate-500 ring-1 ring-slate-200">
                      Updated {activeCase.updatedAt}
                    </span>
                  </div>

                  <div className="mt-5 space-y-5 text-sm">
                    <div className="rounded-2xl bg-[#FAF8F5] p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        Presenting Complain
                      </p>
                      <p className="mt-1 font-semibold text-slate-950">
                        {activeCase.chiefComplaint}
                      </p>
                    </div>

                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-500">
                        History & Clinical Notes
                      </p>
                      <p className="mt-1.5 leading-relaxed text-slate-700">
                        {activeCase.historySummary}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-sky-200/80 bg-sky-50/50 p-4">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-sky-800">
                        Ward Summary & Plan
                      </p>
                      <p className="mt-1.5 leading-relaxed text-slate-800">
                        {activeCase.wardSummary}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </section>
          </LockedGate>
        )}

        {/* TAB 2: MNEMONICS */}
        {activeTab === 'mnemonics' && (
          <LockedGate locked={!active} title="Every bedside mnemonic" description="SOCRATES, AMPLE, ABCDE, GCS and more, searchable in seconds." onUnlock={() => setPaywall({ open: true })}>
          <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
              <div>
                <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                  Mnemonics Tab
                </p>
                <h2 className="mt-1 font-editorial text-2xl font-semibold text-slate-950 sm:text-3xl">
                  Bedside Clinical Mnemonics
                </h2>
              </div>

              <div className="relative w-full sm:w-72">
                <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="text"
                  value={mnemonicQuery}
                  onChange={(e) => setMnemonicQuery(e.target.value)}
                  placeholder="Search SOCRATES, AMPLE, GCS..."
                  className="w-full rounded-xl border border-slate-300 bg-[#FAF8F5] py-2.5 pl-9 pr-3.5 text-xs focus:border-slate-950 focus:bg-white focus:outline-none"
                />
              </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {filteredMnemonics.map((item) => (
                <div
                  key={item.id}
                  className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#FAF8F5] p-5"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-lg bg-slate-950 px-2.5 py-1 font-mono text-xs font-bold text-sky-400">
                        {item.code}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-500">
                        {item.rotation}
                      </span>
                    </div>
                    <h3 className="mt-3 text-base font-bold text-slate-950">{item.title}</h3>
                    <p className="mt-1.5 text-xs font-medium leading-relaxed text-slate-700">
                      {item.breakdown}
                    </p>
                  </div>

                  <p className="mt-4 border-t border-slate-200/80 pt-3 text-xs text-slate-600">
                    <strong className="font-semibold text-slate-900">Ward Tip:</strong>{' '}
                    {item.bedsideTip}
                  </p>
                </div>
              ))}
            </div>
          </section>
          </LockedGate>
        )}

        {/* TAB 3: STUDY */}
        {activeTab === 'study' && (
          <LockedGate locked={!active} title="Rotation revision topics" description="High-yield points and recall prompts for each rotation." onUnlock={() => setPaywall({ open: true })}>
          <section className="grid gap-6 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-4">
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Study Tab
              </p>
              <h2 className="font-editorial text-2xl font-semibold text-slate-950">
                Rotation Revision Topics
              </h2>
              <div className="pt-2 space-y-2.5">
                {STUDY_TOPICS.map((topic) => {
                  const active = topic.id === activeStudyTopic.id;
                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => setSelectedStudyId(topic.id)}
                      className={`w-full rounded-2xl border p-4 text-left transition ${
                        active
                          ? 'border-slate-950 bg-slate-950 text-white shadow-sm'
                          : 'border-slate-200 bg-white text-slate-900 hover:bg-slate-50'
                      }`}
                    >
                      <span
                        className={`text-[10px] font-bold uppercase tracking-wider ${
                          active ? 'text-sky-400' : 'text-sky-700'
                        }`}
                      >
                        {topic.rotation}
                      </span>
                      <p className="mt-1 text-sm font-bold">{topic.title}</p>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="lg:col-span-8">
              <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
                <span className="rounded-full bg-sky-50 px-3 py-1 text-[11px] font-bold text-sky-800">
                  {activeStudyTopic.rotation}
                </span>
                <h3 className="mt-3 font-editorial text-2xl font-semibold text-slate-950 sm:text-3xl">
                  {activeStudyTopic.title}
                </h3>

                <ul className="mt-5 space-y-3 text-xs leading-relaxed text-slate-700 sm:text-sm">
                  {activeStudyTopic.highYieldPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-sky-700" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>

                <div className="mt-6 rounded-2xl border border-slate-200 bg-[#FAF8F5] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-xs font-bold text-slate-950">Bedside Recall Prompt</p>
                    <button
                      type="button"
                      onClick={() => toggleStudyCheck(activeStudyTopic.id)}
                      className="rounded-lg bg-slate-950 px-3 py-1 text-[11px] font-bold text-white hover:bg-slate-800"
                    >
                      {revealedCheckIds[activeStudyTopic.id] ? 'Hide Prompt' : 'Show Prompt'}
                    </button>
                  </div>
                  {revealedCheckIds[activeStudyTopic.id] && (
                    <p className="mt-2.5 text-xs leading-relaxed text-slate-700">
                      {activeStudyTopic.selfCheckPrompt}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </section>
          </LockedGate>
        )}

        {/* TAB 4: RESOURCES */}
        {activeTab === 'resources' && (
          <LockedGate locked={!active} title="Ward checklists & reference sheets" description="Ready-to-use checklists for every ward round." onUnlock={() => setPaywall({ open: true })}>
          <section className="space-y-5 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm sm:p-7">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-sky-700">
                Resources Tab
              </p>
              <h2 className="mt-1 font-editorial text-2xl font-semibold text-slate-950 sm:text-3xl">
                Ward Checklists & Reference Sheets
              </h2>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {RESOURCE_SHEETS.map((sheet) => (
                <div
                  key={sheet.id}
                  className="rounded-2xl border border-slate-200 bg-[#FAF8F5] p-5"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-sky-800">
                    <FileText className="h-4 w-4 text-sky-700" />
                    <span>{sheet.category}</span>
                  </div>
                  <h3 className="mt-2 text-base font-bold text-slate-950">{sheet.title}</h3>
                  <p className="mt-1 text-xs text-slate-600">{sheet.summary}</p>

                  <ul className="mt-4 space-y-2 border-t border-slate-200/80 pt-3.5 text-xs text-slate-700">
                    {sheet.checklist.map((step) => (
                      <li key={step} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                        <span>{step}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
          </LockedGate>
        )}
      </main>

      {paywall.open && (
        <PaywallModal
          account={account}
          reason={paywall.reason}
          onClose={() => setPaywall({ open: false })}
          onPaid={(tierId, reference) => {
            onPaid(tierId, reference);
            setPaywall({ open: false });
            setJustActivated(true);
          }}
        />
      )}
    </div>
  );
};
