import React, { useEffect, useMemo, useRef, useState } from 'react';
import { useLiveQuery } from 'dexie-react-hooks';
import {
  Plus,
  Search,
  Check,
  Trash2,
  SlidersHorizontal,
  WifiOff,
  FileText,
  BookOpen,
  ShieldCheck,
  FileDown,
  AlertTriangle,
  RotateCcw,
} from 'lucide-react';
import { db, ClerkingEntry, WorkspaceProfile } from './db/db';
import { LandingPage } from './components/LandingPage';
import { MnemonicDrawer } from './components/MnemonicDrawer';
import { SignOffModal } from './components/SignOffModal';
import { EditionModal } from './components/EditionModal';
import {
  computePayloadHash,
  exportClerkingPdf,
  isEntryTamperedSinceSignOff,
} from './utils/cryptoAndPdf';

const ROTATIONS = [
  'Internal Medicine',
  'Surgery',
  'Pediatrics',
  'Obstetrics & Gynecology',
  'Community Medicine',
];

function createBlankEntry(rotation = 'Internal Medicine'): ClerkingEntry {
  const now = new Date();
  return {
    id: crypto.randomUUID(),
    rotation,
    encounterDate: now.toISOString().slice(0, 10),
    encounterTime: now.toTimeString().slice(0, 5),
    biodata: {
      identifier: '',
      age: '',
      sex: '',
      tribe: '',
      religion: '',
      occupation: '',
      maritalStatus: '',
      address: '',
    },
    presentingComplaint: '',
    historyPresentingComplaint: '',
    clerkingNotes: '',
    summary: '',
    signedBy: '',
    signedRank: '',
    signatureDataUrl: '',
    payloadHash: '',
    signedAt: null,
    syncState: 'local_only',
    createdAt: Date.now(),
    updatedAt: Date.now(),
  };
}

function hasContent(entry: ClerkingEntry): boolean {
  return Boolean(
    entry.biodata.identifier.trim() ||
      entry.presentingComplaint.trim() ||
      entry.historyPresentingComplaint.trim() ||
      entry.clerkingNotes.trim() ||
      entry.summary.trim()
  );
}

export default function App() {
  const [profile, setProfile] = useState<WorkspaceProfile | null | undefined>(undefined);
  const [activeEntry, setActiveEntry] = useState<ClerkingEntry | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [rotationFilter, setRotationFilter] = useState<string>('ALL');
  const [saveState, setSaveState] = useState<'idle' | 'saving' | 'saved'>('idle');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [signOffOpen, setSignOffOpen] = useState(false);
  const [editionModalOpen, setEditionModalOpen] = useState(false);
  const [tampered, setTampered] = useState(false);
  const initializedRef = useRef(false);

  const entries =
    useLiveQuery(() => db.entries.orderBy('updatedAt').reverse().toArray(), []) || [];

  useEffect(() => {
    db.profile.get('active_profile').then((p) => {
      setProfile(p ?? null);
    });
  }, []);

  useEffect(() => {
    if (!profile || initializedRef.current) return;
    initializedRef.current = true;

    db.entries
      .orderBy('updatedAt')
      .reverse()
      .toArray()
      .then(async (existing) => {
        if (existing.length > 0) {
          setActiveEntry(existing[0]);
        } else {
          const initial = createBlankEntry(profile.rotation);
          await db.entries.put(initial);
          setActiveEntry(initial);
        }
      });
  }, [profile]);

  useEffect(() => {
    if (!activeEntry) {
      setTampered(false);
      return;
    }
    let cancelled = false;
    isEntryTamperedSinceSignOff(activeEntry).then((flag) => {
      if (!cancelled) setTampered(flag);
    });
    return () => {
      cancelled = true;
    };
  }, [activeEntry]);

  useEffect(() => {
    if (!activeEntry) return;
    setSaveState('saving');
    const timer = setTimeout(async () => {
      const updated: ClerkingEntry = {
        ...activeEntry,
        syncState: activeEntry.syncState === 'synced' ? 'dirty' : activeEntry.syncState,
        updatedAt: Date.now(),
      };
      await db.entries.put(updated);
      setSaveState('saved');
    }, 500);

    return () => clearTimeout(timer);
  }, [activeEntry]);

  const filteredEntries = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return entries.filter((item) => {
      const matchesRotation =
        rotationFilter === 'ALL' || item.rotation === rotationFilter;
      if (!matchesRotation) return false;
      if (!q) return true;
      return (
        item.biodata.identifier.toLowerCase().includes(q) ||
        item.presentingComplaint.toLowerCase().includes(q) ||
        item.clerkingNotes.toLowerCase().includes(q) ||
        item.summary.toLowerCase().includes(q) ||
        item.rotation.toLowerCase().includes(q)
      );
    });
  }, [entries, searchQuery, rotationFilter]);

  if (profile === undefined) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#FAF9F6] text-sm text-slate-600">
        Loading Hermosa...
      </div>
    );
  }

  if (!profile) {
    return (
      <LandingPage
        onSetupComplete={(saved) => {
          initializedRef.current = false;
          setProfile(saved);
        }}
      />
    );
  }

  const handleSaveProfile = async (updated: WorkspaceProfile) => {
    await db.profile.put(updated);
    setProfile(updated);
  };

  const handleNewCase = async () => {
    const fresh = createBlankEntry(activeEntry?.rotation || profile.rotation);
    await db.entries.put(fresh);
    setActiveEntry(fresh);
  };

  const handleDeleteCase = async (id: string) => {
    await db.entries.delete(id);
    const remaining = entries.filter((e) => e.id !== id);
    if (remaining.length > 0) {
      setActiveEntry(remaining[0]);
    } else {
      const fresh = createBlankEntry(profile.rotation);
      await db.entries.put(fresh);
      setActiveEntry(fresh);
    }
  };

  const updateBiodata = (field: keyof ClerkingEntry['biodata'], value: string) => {
    setActiveEntry((prev) =>
      prev
        ? {
            ...prev,
            biodata: { ...prev.biodata, [field]: value },
          }
        : prev
    );
  };

  const handleConfirmSignOff = async ({
    signedBy,
    signedRank,
    signatureDataUrl,
  }: {
    signedBy: string;
    signedRank: string;
    signatureDataUrl: string;
  }) => {
    if (!activeEntry) return;
    const hash = await computePayloadHash(activeEntry);
    const signedEntry: ClerkingEntry = {
      ...activeEntry,
      signedBy,
      signedRank,
      signatureDataUrl,
      payloadHash: hash,
      signedAt: Date.now(),
    };
    setActiveEntry(signedEntry);
    setTampered(false);
    await db.entries.put(signedEntry);
  };

  const handleReverifyHash = async () => {
    if (!activeEntry) return;
    const nextHash = await computePayloadHash(activeEntry);
    const updated: ClerkingEntry = {
      ...activeEntry,
      payloadHash: nextHash,
      signedAt: Date.now(),
    };
    setActiveEntry(updated);
    setTampered(false);
    await db.entries.put(updated);
  };

  const editionLabel =
    profile.edition === 'e_pro_1000'
      ? 'E-Edition Pro (₦1,000/mo)'
      : profile.edition === 'e_lite_500'
      ? 'E-Edition Lite (₦500/mo)'
      : 'Physical Edition';

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FAF9F6]/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-3">
            <span className="font-editorial italic text-2xl font-semibold tracking-tight text-slate-950">
              Hermosa
            </span>
            <button
              type="button"
              onClick={() => setEditionModalOpen(true)}
              className="hidden rounded-full bg-slate-900 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-sky-300 hover:bg-slate-800 sm:inline-block"
              title="Manage Edition & Profile"
            >
              {editionLabel}
            </button>
            <span className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-medium text-slate-600 border border-slate-200/80">
              {saveState === 'saving' ? (
                <>
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-500" />
                  Saving...
                </>
              ) : (
                <>
                  <Check className="h-3 w-3 text-emerald-600" />
                  Saved offline
                </>
              )}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setDrawerOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50"
            >
              <BookOpen className="h-4 w-4 text-sky-700" />
              <span className="hidden sm:inline">Mnemonics</span>
            </button>

            <button
              type="button"
              onClick={() => setSignOffOpen(true)}
              disabled={!activeEntry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
            >
              <ShieldCheck className="h-4 w-4 text-teal-700" />
              <span className="hidden sm:inline">Sign Off</span>
            </button>

            <button
              type="button"
              onClick={() => activeEntry && exportClerkingPdf(activeEntry, tampered)}
              disabled={!activeEntry}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-800 hover:bg-slate-50 disabled:opacity-40"
            >
              <FileDown className="h-4 w-4 text-slate-700" />
              <span className="hidden sm:inline">PDF</span>
            </button>

            <button
              type="button"
              onClick={() => setEditionModalOpen(true)}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-3 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-50"
              title="Workspace Settings & Editions"
            >
              <SlidersHorizontal className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{profile.fullName}</span>
            </button>

            <button
              type="button"
              onClick={handleNewCase}
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-3.5 py-2 text-xs font-semibold text-white shadow-sm hover:bg-slate-800"
            >
              <Plus className="h-4 w-4" /> New Case
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-7xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-12">
        <aside className="space-y-3 lg:col-span-3">
          <div className="rounded-2xl border border-slate-200/90 bg-white p-3 shadow-sm space-y-2.5">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-2.5 h-3.5 w-3.5 text-slate-400" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search tag, complain, notes..."
                className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] py-2 pl-8 pr-3 text-xs text-slate-900 placeholder:text-slate-400 focus:border-slate-400 focus:outline-none"
              />
            </div>

            <select
              value={rotationFilter}
              onChange={(e) => setRotationFilter(e.target.value)}
              className="w-full rounded-xl border border-slate-200 bg-[#FAF9F6] px-2.5 py-1.5 text-xs font-medium text-slate-700"
            >
              <option value="ALL">All Rotations ({entries.length})</option>
              {ROTATIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>

          <div className="lg:hidden">
            <select
              value={activeEntry?.id || ''}
              onChange={(e) => {
                const found = entries.find((item) => item.id === e.target.value);
                if (found) setActiveEntry(found);
              }}
              className="w-full rounded-xl border border-slate-300 bg-white px-3 py-2.5 text-xs font-semibold text-slate-900"
            >
              {filteredEntries.map((item) => (
                <option key={item.id} value={item.id}>
                  {(item.biodata.identifier || 'Untitled Case') +
                    ' — ' +
                    (item.presentingComplaint.slice(0, 32) || item.rotation)}
                </option>
              ))}
            </select>
          </div>

          <div className="hidden space-y-2 lg:block max-h-[calc(100vh-13rem)] overflow-y-auto pr-1">
            {filteredEntries.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-300 bg-white/60 p-4 text-center text-xs text-slate-500">
                No matching cases found.
              </div>
            ) : (
              filteredEntries.map((item) => {
                const isSelected = item.id === activeEntry?.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveEntry(item)}
                    className={`w-full rounded-2xl border p-3.5 text-left transition ${
                      isSelected
                        ? 'border-slate-950 bg-white shadow-sm'
                        : 'border-slate-200/80 bg-white/75 hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <p className="truncate text-sm font-bold text-slate-900">
                        {item.biodata.identifier || 'Untitled Case'}
                      </p>
                      <span className="shrink-0 font-mono text-[10px] text-slate-400">
                        {item.encounterDate}
                      </span>
                    </div>
                    <p className="mt-0.5 truncate text-xs text-slate-600">
                      {item.presentingComplaint || 'No presenting complain yet'}
                    </p>
                    <div className="mt-2 flex items-center justify-between">
                      <span className="rounded-md bg-slate-100 px-2 py-0.5 text-[10px] font-medium text-slate-600">
                        {item.rotation}
                      </span>
                      {item.signedBy && (
                        <span className="text-[10px] font-semibold text-teal-700">
                          Signed
                        </span>
                      )}
                    </div>
                  </button>
                );
              })
            )}
          </div>
        </aside>

        {activeEntry && (
          <section className="lg:col-span-9">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-5 shadow-sm sm:p-8">
              {tampered && (
                <div className="mb-5 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs text-amber-950">
                  <div className="flex items-center gap-2">
                    <AlertTriangle className="h-4 w-4 shrink-0 text-amber-700" />
                    <span>
                      Case edited after supervisor sign-off ({activeEntry.signedBy}). Re-verify
                      the hash or obtain a fresh sign-off.
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={handleReverifyHash}
                    className="inline-flex items-center gap-1 rounded-xl bg-amber-900 px-3 py-1.5 text-[11px] font-semibold text-white hover:bg-amber-800"
                  >
                    <RotateCcw className="h-3 w-3" /> Update Hash
                  </button>
                </div>
              )}

              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                <div className="flex flex-wrap items-center gap-2.5">
                  <select
                    value={activeEntry.rotation}
                    onChange={(e) =>
                      setActiveEntry({ ...activeEntry, rotation: e.target.value })
                    }
                    className="rounded-xl border border-slate-300 bg-[#FAF9F6] px-3 py-1.5 text-xs font-semibold text-slate-900"
                  >
                    {ROTATIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>

                  <input
                    type="date"
                    value={activeEntry.encounterDate}
                    onChange={(e) =>
                      setActiveEntry({ ...activeEntry, encounterDate: e.target.value })
                    }
                    className="rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800"
                  />

                  <input
                    type="time"
                    value={activeEntry.encounterTime}
                    onChange={(e) =>
                      setActiveEntry({ ...activeEntry, encounterTime: e.target.value })
                    }
                    className="rounded-xl border border-slate-300 px-2.5 py-1.5 text-xs text-slate-800"
                  />
                </div>

                <div className="flex items-center gap-2">
                  {activeEntry.signedBy && (
                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${
                        tampered
                          ? 'bg-amber-100 text-amber-900'
                          : 'bg-teal-50 text-teal-800'
                      }`}
                    >
                      {tampered ? 'Modified after sign-off' : 'Signed'}: {activeEntry.signedBy} (
                      {activeEntry.signedRank})
                    </span>
                  )}

                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-medium text-emerald-700">
                    <WifiOff className="h-3 w-3" /> Local Device Storage
                  </span>

                  {hasContent(activeEntry) && (
                    <button
                      type="button"
                      onClick={() => handleDeleteCase(activeEntry.id)}
                      className="rounded-xl border border-slate-200 p-2 text-slate-400 hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                      title="Delete Case"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <div className="mt-6">
                <div className="flex items-center gap-2">
                  <FileText className="h-4 w-4 text-sky-700" />
                  <h2 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Patient Biodata
                  </h2>
                </div>

                <div className="mt-3 grid gap-3 sm:grid-cols-2 md:grid-cols-4">
                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">
                      Patient Tag / Initials
                    </label>
                    <input
                      type="text"
                      value={activeEntry.biodata.identifier}
                      onChange={(e) => updateBiodata('identifier', e.target.value)}
                      placeholder="e.g. A.B. (Bed 4)"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">Age</label>
                    <input
                      type="text"
                      value={activeEntry.biodata.age}
                      onChange={(e) => updateBiodata('age', e.target.value)}
                      placeholder="e.g. 34 yrs"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">Sex</label>
                    <select
                      value={activeEntry.biodata.sex}
                      onChange={(e) => updateBiodata('sex', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">
                      Occupation
                    </label>
                    <input
                      type="text"
                      value={activeEntry.biodata.occupation}
                      onChange={(e) => updateBiodata('occupation', e.target.value)}
                      placeholder="e.g. Teacher"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">Tribe</label>
                    <input
                      type="text"
                      value={activeEntry.biodata.tribe}
                      onChange={(e) => updateBiodata('tribe', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">
                      Religion
                    </label>
                    <input
                      type="text"
                      value={activeEntry.biodata.religion}
                      onChange={(e) => updateBiodata('religion', e.target.value)}
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">
                      Marital Status
                    </label>
                    <input
                      type="text"
                      value={activeEntry.biodata.maritalStatus}
                      onChange={(e) => updateBiodata('maritalStatus', e.target.value)}
                      placeholder="e.g. Married"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="text-[11px] font-semibold text-slate-500">
                      Address / Area
                    </label>
                    <input
                      type="text"
                      value={activeEntry.biodata.address}
                      onChange={(e) => updateBiodata('address', e.target.value)}
                      placeholder="e.g. Maiduguri"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3 py-2 text-sm focus:border-slate-900 focus:outline-none"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-6 space-y-5">
                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Presenting Complain
                  </label>
                  <textarea
                    rows={2}
                    value={activeEntry.presentingComplaint}
                    onChange={(e) =>
                      setActiveEntry({
                        ...activeEntry,
                        presentingComplaint: e.target.value,
                      })
                    }
                    placeholder="Chief complain(s) and duration..."
                    className="mt-1.5 w-full rounded-2xl border border-slate-300 p-3.5 text-sm leading-relaxed focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    History of Present Complain
                  </label>
                  <textarea
                    rows={5}
                    value={activeEntry.historyPresentingComplaint}
                    onChange={(e) =>
                      setActiveEntry({
                        ...activeEntry,
                        historyPresentingComplaint: e.target.value,
                      })
                    }
                    placeholder="Chronological onset, progression, associated symptoms, and pertinent negatives..."
                    className="mt-1.5 w-full rounded-2xl border border-slate-300 p-3.5 text-sm leading-relaxed focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-xs font-bold uppercase tracking-wider text-slate-600">
                    Clerking Notes
                  </label>
                  <textarea
                    rows={9}
                    value={activeEntry.clerkingNotes}
                    onChange={(e) =>
                      setActiveEntry({
                        ...activeEntry,
                        clerkingNotes: e.target.value,
                      })
                    }
                    placeholder="Past medical/surgical history, drug & allergy history, family/social history, systemic review, physical examination, differentials, and plan..."
                    className="mt-1.5 w-full rounded-2xl border border-slate-300 bg-[#FAF9F6]/60 p-4 text-sm leading-relaxed focus:border-slate-900 focus:outline-none"
                  />
                </div>

                <div className="rounded-2xl border border-slate-200/90 bg-[#FAF9F6] p-4 sm:p-5">
                  <label className="font-editorial text-xl font-semibold text-slate-950">
                    Summary
                  </label>
                  <p className="text-xs text-slate-500">
                    Concise ward-round presentation summary
                  </p>
                  <textarea
                    rows={4}
                    value={activeEntry.summary}
                    onChange={(e) =>
                      setActiveEntry({
                        ...activeEntry,
                        summary: e.target.value,
                      })
                    }
                    placeholder="e.g. A 34-year-old married female teacher presenting with..."
                    className="mt-2 w-full rounded-xl border border-slate-300 bg-white p-3.5 text-sm leading-relaxed focus:border-slate-900 focus:outline-none"
                  />
                </div>
              </div>
            </div>
          </section>
        )}
      </main>

      <MnemonicDrawer
        open={drawerOpen}
        onClose={() => setDrawerOpen(false)}
        onInsertText={(snippet) =>
          setActiveEntry((prev) =>
            prev ? { ...prev, clerkingNotes: `${prev.clerkingNotes}${snippet}` } : prev
          )
        }
      />

      <SignOffModal
        open={signOffOpen}
        onClose={() => setSignOffOpen(false)}
        initialName={activeEntry?.signedBy || ''}
        initialRank={activeEntry?.signedRank || 'Registrar'}
        onConfirm={handleConfirmSignOff}
      />

      {profile && (
        <EditionModal
          open={editionModalOpen}
          onClose={() => setEditionModalOpen(false)}
          profile={profile}
          onSaveProfile={handleSaveProfile}
        />
      )}
    </div>
  );
}
