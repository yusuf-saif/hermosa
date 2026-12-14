import React, { useState } from 'react';
import { Check, ArrowRight, ShieldCheck, BookOpen, WifiOff } from 'lucide-react';
import { db, EditionTier, WorkspaceProfile } from '../db/db';

interface LandingPageProps {
  onSetupComplete: (profile: WorkspaceProfile) => void;
}

const EDITIONS: {
  id: EditionTier;
  badge: string;
  title: string;
  price: string;
  period: string;
  description: string;
  perks: string[];
  featured?: boolean;
}[] = [
  {
    id: 'e_lite_500',
    badge: 'E-Edition Lite',
    title: 'Essential Clerking',
    price: '₦500',
    period: '/ month',
    description: 'Clean offline clerking workspace for daily ward rounds and structured patient notes.',
    perks: [
      'Structured biodata, PC & HPC capture',
      'Offline-first storage on your device',
      'Built-in SOCRATES, AMPLE, ABCDE & GCS',
    ],
  },
  {
    id: 'e_pro_1000',
    badge: 'E-Edition Pro • Popular',
    title: 'Complete Clinical Suite',
    price: '₦1,000',
    period: '/ month',
    description: 'Full digital clerking workspace with supervisor sign-offs and print-ready PDF exports.',
    perks: [
      'Everything in E-Edition Lite',
      'In-person supervisor signature & hash lock',
      'One-tap clean PDF case export',
    ],
    featured: true,
  },
  {
    id: 'physical_order',
    badge: 'Physical Copy',
    title: 'Hermosa Print Edition',
    price: 'Physical',
    period: '/ order',
    description: 'Order a physical Hermosa clerking copy for bedside writing alongside your digital setup.',
    perks: [
      'Physical Hermosa clerking copy delivery',
      'Structured ward-round layout',
      'Pairs with your Hermosa account',
    ],
  },
];

export const LandingPage: React.FC<LandingPageProps> = ({ onSetupComplete }) => {
  const [selectedEdition, setSelectedEdition] = useState<EditionTier>('e_pro_1000');
  const [fullName, setFullName] = useState('');
  const [rotation, setRotation] = useState('Internal Medicine');
  const [saving, setSaving] = useState(false);

  const handleChooseEdition = (tier: EditionTier) => {
    setSelectedEdition(tier);
    document.getElementById('setup-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) return;
    setSaving(true);
    const profile: WorkspaceProfile = {
      id: 'active_profile',
      fullName: fullName.trim(),
      rotation,
      edition: selectedEdition,
      createdAt: Date.now(),
    };
    await db.profile.put(profile);
    setSaving(false);
    onSetupComplete(profile);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F6] text-slate-900">
      <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-[#FAF9F6]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <div className="flex items-baseline gap-2.5">
            <span className="font-editorial italic text-3xl font-semibold tracking-tight text-slate-950">
              Hermosa
            </span>
            <span className="rounded-full bg-slate-950 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-widest text-sky-300">
              Clinical
            </span>
          </div>

          <nav className="hidden items-center gap-7 text-sm font-medium text-slate-600 md:flex">
            <a href="#workflow" className="hover:text-slate-950">Workflow</a>
            <a href="#editions" className="hover:text-slate-950">Editions</a>
            <a href="#setup-section" className="hover:text-slate-950">Set Up</a>
          </nav>

          <a
            href="#setup-section"
            className="rounded-xl bg-slate-950 px-4 py-2 text-xs font-semibold text-white hover:bg-slate-800"
          >
            Set Up Workspace
          </a>
        </div>
      </header>

      <section className="mx-auto max-w-6xl px-5 pt-14 pb-16">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-3.5 py-1.5 text-xs font-medium text-slate-700 shadow-sm">
              <WifiOff className="h-3.5 w-3.5 text-emerald-600" />
              Works Offline on Hospital Wards
            </div>

            <h1 className="text-4xl font-bold tracking-tight text-slate-950 sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
              Clerk every case with clarity, structure, and speed.
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Hermosa gives medical students and clinicians a calm, fast workspace for structured patient biodata, presenting complaints, detailed notes, ward summaries, mnemonics, and supervisor sign-offs.
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#setup-section"
                className="inline-flex items-center gap-2 rounded-xl bg-slate-950 px-6 py-3.5 text-sm font-semibold text-white shadow-md hover:bg-slate-800"
              >
                Pick Edition & Start <ArrowRight className="h-4 w-4" />
              </a>
              <a
                href="#editions"
                className="rounded-xl border border-slate-300 bg-white px-6 py-3.5 text-sm font-semibold text-slate-800 hover:bg-slate-50"
              >
                View Plans (From ₦500/mo)
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-6 shadow-xl">
              <div className="flex items-center justify-between border-b border-slate-100 pb-3.5">
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-sky-700">
                    Bedside Workspace
                  </p>
                  <p className="text-sm font-bold text-slate-900">Internal Medicine • Ward A</p>
                </div>
                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-semibold text-emerald-700">
                  Auto-Saved
                </span>
              </div>

              <div className="mt-4 space-y-3 text-xs">
                <div className="grid grid-cols-2 gap-2 rounded-2xl border border-slate-200/70 bg-[#FAF9F6] p-3.5">
                  <div>
                    <span className="text-slate-400">Patient Tag:</span>{' '}
                    <span className="font-semibold text-slate-900">M.A. (Bed 4)</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Age / Sex:</span>{' '}
                    <span className="font-semibold text-slate-900">42y / Male</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Occupation:</span>{' '}
                    <span className="font-semibold text-slate-900">Trader</span>
                  </div>
                  <div>
                    <span className="text-slate-400">Marital:</span>{' '}
                    <span className="font-semibold text-slate-900">Married</span>
                  </div>
                </div>

                <div className="rounded-2xl border border-slate-200/80 p-3.5">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    Presenting Complain
                  </p>
                  <p className="mt-1 text-slate-800">
                    Central crushing chest pain radiating to the left arm for 4 hours.
                  </p>
                </div>

                <div className="rounded-2xl border border-slate-200/80 bg-[#FAF9F6] p-3.5">
                  <p className="font-editorial text-lg font-semibold text-slate-950">Summary</p>
                  <p className="mt-0.5 text-slate-700">
                    42-year-old male trader presenting with 4-hour acute chest pain; initial ECG and cardiac markers underway.
                  </p>
                </div>

                <div className="flex flex-wrap gap-1.5 pt-1">
                  {['SOCRATES', 'AMPLE', 'ABCDE', 'GCS', 'TINCABED', 'DEADLY DOZEN'].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-md bg-slate-100 px-2 py-1 font-mono text-[10px] font-medium text-slate-700"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section id="workflow" className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-widest text-sky-700">Clinical Workflow</p>
            <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
              Designed for day-to-day ward clerking
            </h2>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200/90 bg-[#FAF9F6] p-6">
              <BookOpen className="h-5 w-5 text-slate-900" />
              <h3 className="mt-4 text-base font-bold text-slate-950">Structured Case Capture</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Record patient biodata, presenting complain, history of present complain, examination notes, and a crisp ward-round summary.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-[#FAF9F6] p-6">
              <WifiOff className="h-5 w-5 text-slate-900" />
              <h3 className="mt-4 text-base font-bold text-slate-950">Instant Mnemonics & GCS</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Access SOCRATES, AMPLE, ABCDE, TINCABED, Deadly Dozen, and an interactive GCS calculator without leaving your active note.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200/90 bg-[#FAF9F6] p-6">
              <ShieldCheck className="h-5 w-5 text-slate-900" />
              <h3 className="mt-4 text-base font-bold text-slate-950">Supervisor Sign-Off & PDF</h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Collect in-person registrar or consultant signatures with tamper-evident hashing and export clean PDFs anytime.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section id="editions" className="mx-auto max-w-6xl px-5 py-16">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-700">Editions & Access</p>
          <h2 className="mt-2 text-3xl font-bold tracking-tight text-slate-950">
            Choose your Hermosa edition
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            Pick a monthly E-Edition plan or order a physical Hermosa copy.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {EDITIONS.map((ed) => (
            <div
              key={ed.id}
              className={`flex flex-col justify-between rounded-3xl bg-white p-6 transition ${
                ed.featured
                  ? 'border-2 border-slate-950 shadow-lg'
                  : 'border border-slate-200 shadow-sm'
              }`}
            >
              <div>
                <span
                  className={`inline-block rounded-full px-3 py-1 text-xs font-semibold ${
                    ed.featured ? 'bg-sky-100 text-sky-900' : 'bg-slate-100 text-slate-700'
                  }`}
                >
                  {ed.badge}
                </span>
                <div className="mt-4 flex items-baseline gap-1">
                  <span className="text-3xl font-bold text-slate-950">{ed.price}</span>
                  <span className="text-sm text-slate-500">{ed.period}</span>
                </div>
                <p className="mt-2 text-sm text-slate-600">{ed.description}</p>

                <ul className="mt-5 space-y-2.5 text-sm text-slate-700">
                  {ed.perks.map((perk) => (
                    <li key={perk} className="flex items-start gap-2">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <button
                type="button"
                onClick={() => handleChooseEdition(ed.id)}
                className={`mt-7 w-full rounded-xl py-3 text-sm font-semibold transition ${
                  ed.featured
                    ? 'bg-slate-950 text-white hover:bg-slate-800'
                    : 'border border-slate-950 text-slate-950 hover:bg-slate-950 hover:text-white'
                }`}
              >
                {ed.id === 'physical_order' ? 'Order Physical Edition' : `Select ${ed.price}/mo`}
              </button>
            </div>
          ))}
        </div>
      </section>

      <section id="setup-section" className="mx-auto max-w-3xl px-5 pb-20">
        <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-lg sm:p-8">
          <p className="text-xs font-bold uppercase tracking-widest text-sky-700">Workspace Setup</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-950">Configure your Hermosa workspace</h2>
          <p className="mt-1 text-sm text-slate-600">
            Confirm your edition and profile details to open your clerking workspace.
          </p>

          <form onSubmit={handleSubmit} className="mt-6 space-y-4">
            <div>
              <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                Selected Edition
              </label>
              <select
                value={selectedEdition}
                onChange={(e) => setSelectedEdition(e.target.value as EditionTier)}
                className="mt-1.5 w-full rounded-xl border border-slate-300 bg-[#FAF9F6] px-3.5 py-2.5 text-sm font-medium text-slate-900"
              >
                <option value="e_lite_500">E-Edition Lite — ₦500 / month</option>
                <option value="e_pro_1000">E-Edition Pro — ₦1,000 / month</option>
                <option value="physical_order">Physical Edition Order</option>
              </select>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Your Name
                </label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Dr. / Student Name"
                  className="mt-1.5 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wide text-slate-600">
                  Starting Rotation
                </label>
                <select
                  value={rotation}
                  onChange={(e) => setRotation(e.target.value)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm"
                >
                  <option>Internal Medicine</option>
                  <option>Surgery</option>
                  <option>Pediatrics</option>
                  <option>Obstetrics & Gynecology</option>
                  <option>Community Medicine</option>
                </select>
              </div>
            </div>

            <button
              type="submit"
              disabled={saving || !fullName.trim()}
              className="w-full rounded-xl bg-slate-950 py-3.5 text-sm font-semibold text-white hover:bg-slate-800 disabled:opacity-40"
            >
              {saving ? 'Setting Up...' : 'Complete Setup & Open Clerking App'}
            </button>
          </form>
        </div>
      </section>
    </div>
  );
};
