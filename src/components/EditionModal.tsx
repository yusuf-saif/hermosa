import React, { useState } from 'react';
import { X, Check, BookOpen, Sparkles, Package } from 'lucide-react';
import { EditionTier, WorkspaceProfile } from '../db/db';

interface EditionModalProps {
  open: boolean;
  onClose: () => void;
  profile: WorkspaceProfile;
  onSaveProfile: (updated: WorkspaceProfile) => Promise<void> | void;
}

const ROTATIONS = [
  'Internal Medicine',
  'Surgery',
  'Pediatrics',
  'Obstetrics & Gynecology',
  'Community Medicine',
];

const TIERS: {
  id: EditionTier;
  name: string;
  price: string;
  cadence: string;
  badge?: string;
  desc: string;
  perks: string[];
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  {
    id: 'e_lite_500',
    name: 'E-Edition Lite',
    price: '₦500',
    cadence: '/ month',
    desc: 'Structured ward clerking with offline storage and built-in clinical mnemonics.',
    perks: ['Biodata, PC, HPC, Notes & Summary', 'Offline IndexedDB auto-save', 'SOCRATES, AMPLE, ABCDE & GCS'],
    icon: BookOpen,
  },
  {
    id: 'e_pro_1000',
    name: 'E-Edition Pro',
    price: '₦1,000',
    cadence: '/ month',
    badge: 'Recommended',
    desc: 'Full digital workspace with supervisor sign-off hash verification and clean PDF export.',
    perks: ['Everything in E-Edition Lite', 'Supervisor signature + SHA-256 lock', 'One-tap PDF ward sheet export'],
    icon: Sparkles,
  },
  {
    id: 'physical_order',
    name: 'Physical Edition',
    price: 'Order',
    cadence: 'print + digital',
    desc: 'Printed bedside clerking edition paired with offline-first workspace access.',
    perks: ['Structured clinical layout', 'Pairs with Hermosa digital workspace', 'Local order request saved'],
    icon: Package,
  },
];

export const EditionModal: React.FC<EditionModalProps> = ({
  open,
  onClose,
  profile,
  onSaveProfile,
}) => {
  const [fullName, setFullName] = useState(profile.fullName);
  const [rotation, setRotation] = useState(profile.rotation);
  const [edition, setEdition] = useState<EditionTier>(profile.edition);
  const [orderNote, setOrderNote] = useState('');
  const [savedNotice, setSavedNotice] = useState(false);

  if (!open) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    await onSaveProfile({
      ...profile,
      fullName: fullName.trim(),
      rotation,
      edition,
    });
    setSavedNotice(true);
    setTimeout(() => {
      setSavedNotice(false);
      onClose();
    }, 650);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4 backdrop-blur-[2px]">
      <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">
              Workspace & Editions
            </p>
            <h2 className="text-xl font-bold text-slate-900">Edition & Clinician Profile</h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
            aria-label="Close"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-5 space-y-5">
          <div className="grid gap-3 sm:grid-cols-3">
            {TIERS.map((t) => {
              const Icon = t.icon;
              const selected = edition === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setEdition(t.id)}
                  className={`flex flex-col justify-between rounded-2xl border p-4 text-left transition ${
                    selected
                      ? 'border-slate-950 bg-[#FAF9F6] ring-1 ring-slate-950'
                      : 'border-slate-200 bg-white hover:border-slate-300'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl bg-slate-900 text-sky-300">
                        <Icon className="h-4 w-4" />
                      </span>
                      {t.badge && (
                        <span className="rounded-full bg-sky-100 px-2 py-0.5 text-[10px] font-bold text-sky-900">
                          {t.badge}
                        </span>
                      )}
                    </div>
                    <h3 className="mt-3 text-sm font-bold text-slate-900">{t.name}</h3>
                    <p className="mt-1 font-mono text-lg font-bold text-slate-950">
                      {t.price}{' '}
                      <span className="font-sans text-xs font-normal text-slate-500">
                        {t.cadence}
                      </span>
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed text-slate-600">{t.desc}</p>
                    <ul className="mt-3 space-y-1 text-[11px] text-slate-700">
                      {t.perks.map((p) => (
                        <li key={p} className="flex items-start gap-1.5">
                          <Check className="mt-0.5 h-3 w-3 shrink-0 text-emerald-600" />
                          <span>{p}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </button>
              );
            })}
          </div>

          {edition === 'physical_order' && (
            <div className="rounded-2xl border border-amber-200 bg-amber-50/70 p-3.5">
              <label className="block text-xs font-semibold text-amber-950">
                Physical Edition Delivery / Pickup Note (Optional)
              </label>
              <input
                type="text"
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="e.g. Maiduguri / UMTH rotation — prefer pickup or local dispatch"
                className="mt-1.5 w-full rounded-xl border border-amber-300 bg-white px-3 py-2 text-xs text-slate-900"
              />
            </div>
          )}

          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Clinician / Student Name
              </label>
              <input
                type="text"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                required
                className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2 text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-600">
                Default Rotation
              </label>
              <select
                value={rotation}
                onChange={(e) => setRotation(e.target.value)}
                className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-sm"
              >
                {ROTATIONS.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </div>
          </div>

          <div className="flex items-center justify-end gap-2.5 pt-2">
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-slate-300 px-4 py-2.5 text-xs font-semibold text-slate-700 hover:bg-slate-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="inline-flex items-center gap-1.5 rounded-xl bg-slate-950 px-5 py-2.5 text-xs font-semibold text-white hover:bg-slate-800"
            >
              {savedNotice ? (
                <>
                  <Check className="h-4 w-4 text-emerald-400" /> Updated
                </>
              ) : (
                'Save Workspace Settings'
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};
