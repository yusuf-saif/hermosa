import React, { useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  Check,
  ChevronDown,
  FolderOpen,
  GraduationCap,
  Layers,
  Package,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { Hero3D } from './Hero3D';
import { CoverShowcase } from './CoverShowcase';
import { useScrollFx } from '../hooks/useScrollFx';
import { useScrollReveal } from '../hooks/useLandingMotion';
import {
  CheckoutMode,
  FAQS,
  PHYSICAL_EDITION,
  VIRTUAL_TIERS,
  WORKSPACE_PILLARS,
} from '../data/catalog';

export interface StorefrontSessionPayload {
  mode: 'virtual' | 'physical';
  fullName: string;
  email: string;
  rotation: string;
  tierId?: 'lite_500' | 'pro_1000';
  deliveryLocation?: string;
  quantity?: number;
  notes?: string;
}

interface LandingPageProps {
  onProceedToDashboard: (payload: StorefrontSessionPayload) => void;
  onSignInExisting: (identifier: string) => void;
}

const ROTATIONS = [
  'Internal Medicine',
  'Surgery',
  'Pediatrics',
  'Obstetrics & Gynecology',
  'Community Medicine',
];

export const LandingPage: React.FC<LandingPageProps> = ({
  onProceedToDashboard,
  onSignInExisting,
}) => {
  const pageRef = useScrollReveal<HTMLDivElement>();
  useScrollFx();
  const [selectedTier, setSelectedTier] = useState<'lite_500' | 'pro_1000'>('pro_1000');
  const [activePillarId, setActivePillarId] = useState<string>('clerking');
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<CheckoutMode>('virtual');

  // Virtual checkout form state
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [rotation, setRotation] = useState('Internal Medicine');

  // Sign-in state
  const [signInValue, setSignInValue] = useState('');

  // Physical order form state
  const [orderName, setOrderName] = useState('');
  const [orderLocation, setOrderLocation] = useState('');
  const [orderQuantity, setOrderQuantity] = useState(1);
  const [orderContact, setOrderContact] = useState('');
  const [orderNotes, setOrderNotes] = useState('');
  const [orderConfirmed, setOrderConfirmed] = useState(false);

  const openVirtualCheckout = (tierId?: 'lite_500' | 'pro_1000') => {
    if (tierId) setSelectedTier(tierId);
    setModalMode('virtual');
    setModalOpen(true);
  };

  const openPhysicalOrder = () => {
    setModalMode('physical');
    setOrderConfirmed(false);
    setModalOpen(true);
  };

  const openSignIn = () => {
    setModalMode('signin');
    setModalOpen(true);
  };

  const activeTierObj =
    VIRTUAL_TIERS.find((t) => t.id === selectedTier) || VIRTUAL_TIERS[1];

  const activePillar =
    WORKSPACE_PILLARS.find((p) => p.id === activePillarId) || WORKSPACE_PILLARS[0];

  const handleVirtualSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim()) return;
    onProceedToDashboard({
      mode: 'virtual',
      fullName: fullName.trim(),
      email: email.trim(),
      rotation,
      tierId: selectedTier,
    });
  };

  const handleSignInSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!signInValue.trim()) return;
    onSignInExisting(signInValue.trim());
  };

  const handlePhysicalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!orderName.trim() || !orderLocation.trim()) return;
    setOrderConfirmed(true);
  };

  const pillarIcon = (id: string) => {
    switch (id) {
      case 'clerking':
        return <Layers className="h-4 w-4 text-plum-300" />;
      case 'mnemonics':
        return <BookOpen className="h-4 w-4 text-plum-300" />;
      case 'study':
        return <GraduationCap className="h-4 w-4 text-plum-300" />;
      default:
        return <FolderOpen className="h-4 w-4 text-plum-300" />;
    }
  };

  return (
    <div ref={pageRef} className="landing-root min-h-screen bg-[#FAF8F5] text-slate-900 antialiased selection:bg-plum-200 selection:text-plum-900">
      <div className="scroll-progress" aria-hidden />

      {/* Top Bar */}
      <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-[#FAF8F5]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6">
          <a href="#top" className="flex items-baseline gap-2.5">
            <img src="/brand/wordmark-plum.png" alt="Hermosa" className="h-6 w-auto sm:h-8" />
            <span className="hidden text-[11px] font-semibold uppercase tracking-[0.18em] text-slate-500 sm:inline">
              Clinical Companion
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-sm font-medium text-slate-600 md:flex">
            <a href="#editions" className="transition hover:text-slate-950">
              Physical & Virtual
            </a>
            <a href="#inside" className="transition hover:text-slate-950">
              What’s Inside
            </a>
            <a href="#journey" className="transition hover:text-slate-950">
              How It Works
            </a>
            <a href="#faq" className="transition hover:text-slate-950">
              FAQ
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={openSignIn}
              className="whitespace-nowrap rounded-full border border-slate-300 bg-white px-3 py-2 text-xs sm:px-4 font-semibold text-slate-800 transition hover:border-slate-400 hover:bg-slate-50"
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => openVirtualCheckout(selectedTier)}
              className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-full bg-plum-700 px-3 py-2 text-xs sm:px-4 font-semibold text-white shadow-sm transition hover:bg-plum-800"
            >
              Sign Up Free <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Editorial Product Hero */}
      <section id="top" className="hero-aurora relative overflow-hidden border-b border-slate-200/80 bg-white">
        <div className="aurora-orb orb-1" aria-hidden />
        <div className="aurora-orb orb-2" aria-hidden />
        <div className="aurora-orb orb-3" aria-hidden />
        <div className="hero-grid" aria-hidden />
        <div className="mx-auto grid max-w-6xl relative items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:py-20">
          <div className="hero-copy hero-parallax-copy space-y-6 lg:col-span-7">
            <div className="inline-flex items-center gap-2 rounded-full border border-plum-200 bg-plum-50/80 px-3.5 py-1 text-xs font-semibold text-plum-800">
              <Sparkles className="h-3.5 w-3.5 text-plum-500" />
              Physical Bedside Copy + Virtual Edition
            </div>

            <h1 className="font-editorial text-4xl font-semibold leading-[1.06] tracking-tight text-slate-950 sm:text-5xl lg:text-[3.7rem]">
              Clerk with poise. Recall faster.{' '}
              <span className="text-shimmer">Own every rotation.</span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Hermosa is a clinical clerking companion crafted for medical students and
              clinicians. Carry the <strong className="font-semibold text-slate-950">Physical Copy</strong>{' '}
              on ward rounds, or get the{' '}
              <strong className="font-semibold text-slate-950">Virtual Copy</strong>—sign up free, explore your dashboard, then activate a plan to download it to your
              phone or use it on the web across{' '}
              <strong className="font-semibold text-slate-950">Clerking</strong>,{' '}
              <strong className="font-semibold text-slate-950">Mnemonics</strong>,{' '}
              <strong className="font-semibold text-slate-950">Study</strong>, and{' '}
              <strong className="font-semibold text-slate-950">Resources</strong>.
            </p>

            <div className="flex flex-wrap items-center gap-3.5 pt-1">
              <button
                type="button"
                onClick={() => openVirtualCheckout(selectedTier)}
                className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-6 py-3.5 text-sm font-semibold text-white shadow-md shadow-slate-950/10 transition hover:bg-plum-800"
              >
                Sign Up Free <ArrowRight className="h-4 w-4" />
              </button>

              <button
                type="button"
                onClick={openPhysicalOrder}
                className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-[#FAF8F5] px-6 py-3.5 text-sm font-semibold text-slate-950 transition hover:border-slate-400 hover:bg-slate-100"
              >
                <Package className="h-4 w-4 text-plum-600" /> Order Physical Copy
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-slate-100 pt-5 text-xs font-medium text-slate-500">
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Download to phone or use on web
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Physical print edition available
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Check className="h-3.5 w-3.5 text-emerald-600" /> Built for clinical rotations
              </span>
            </div>
          </div>

          <div className="hero-parallax-art lg:col-span-5" data-reveal="zoom">
            <Hero3D />
          </div>
        </div>
      </section>

      <CoverShowcase />

      {/* Editions Merchandising: Physical Copy & Virtual Copy */}
      <section id="editions" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-plum-600">
              Choose Your Copy
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-slate-950 sm:text-4xl">
              Order the Physical Copy or unlock the Virtual Copy.
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-slate-500">
            Sign up free and explore the dashboard, then activate a monthly plan to download to your phone or use the web
            version, or place an order for the physical book.
          </p>
        </div>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          {/* Physical Copy Merchandising Card */}
          <div className="flex flex-col justify-between tilt-card rounded-3xl border border-slate-200 bg-white p-7 shadow-sm lg:col-span-4" data-reveal>
            <div>
              <div className="flex items-center justify-between">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-[11px] font-bold text-amber-900 ring-1 ring-amber-200/80">
                  <Package className="h-3.5 w-3.5 text-amber-700" /> Physical Copy
                </span>
                <span className="text-xs font-medium text-slate-400">Print Book</span>
              </div>

              <h3 className="mt-5 font-editorial text-2xl font-semibold text-slate-950">
                {PHYSICAL_EDITION.name}
              </h3>
              <p className="mt-1.5 text-xs leading-relaxed text-slate-600">
                {PHYSICAL_EDITION.subtitle}
              </p>

              <p className="mt-5 font-mono text-2xl font-bold text-slate-950">
                {PHYSICAL_EDITION.priceLabel}
              </p>

              <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                {PHYSICAL_EDITION.highlights.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-emerald-600" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 grid grid-cols-3 gap-2 rounded-2xl bg-[#FAF8F5] p-3 text-center">
                {PHYSICAL_EDITION.details.map((d) => (
                  <div key={d.label}>
                    <p className="text-[10px] font-medium text-slate-400">{d.label}</p>
                    <p className="mt-0.5 text-[11px] font-bold text-slate-800">{d.value}</p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={openPhysicalOrder}
              className="mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl border border-plum-700 bg-white px-5 py-3.5 text-xs font-bold text-slate-950 transition hover:bg-plum-700 hover:text-white"
            >
              Order Physical Copy <ArrowRight className="h-4 w-4" />
            </button>
          </div>

          {/* Virtual Copy Plans */}
          <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
            {VIRTUAL_TIERS.map((tier) => {
              const selected = selectedTier === tier.id;
              return (
                <div
                  key={tier.id}
                  onClick={() => setSelectedTier(tier.id)}
                  data-reveal
                  style={{ transitionDelay: `${VIRTUAL_TIERS.indexOf(tier) * 120 + 120}ms` }}
                  className={`tilt-card flex cursor-pointer flex-col justify-between rounded-3xl border p-7 transition ${
                    selected
                      ? 'border-plum-700 bg-white shadow-lg ring-1 ring-plum-700'
                      : 'border-slate-200 bg-white/80 hover:border-slate-300 hover:bg-white'
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-plum-50 px-3 py-1 text-[11px] font-bold text-plum-700 ring-1 ring-plum-200/80">
                        Virtual Copy
                      </span>
                      {tier.badge && (
                        <span className="rounded-full bg-plum-700 px-3 py-0.5 text-[10px] font-bold uppercase tracking-wider text-plum-200">
                          {tier.badge}
                        </span>
                      )}
                    </div>

                    <h3 className="mt-5 font-editorial text-2xl font-semibold text-slate-950">
                      {tier.name}
                    </h3>
                    <div className="mt-2 flex items-baseline gap-1.5">
                      <span className="font-mono text-3xl font-bold text-slate-950">
                        {tier.price}
                      </span>
                      <span className="text-xs font-medium text-slate-500">{tier.cadence}</span>
                    </div>
                    <p className="mt-2 text-xs leading-relaxed text-slate-600">{tier.summary}</p>

                    <ul className="mt-5 space-y-2.5 border-t border-slate-100 pt-4 text-xs text-slate-700">
                      {tier.features.map((feat) => (
                        <li key={feat} className="flex items-start gap-2">
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-plum-600" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openVirtualCheckout(tier.id);
                    }}
                    className={`mt-7 inline-flex w-full items-center justify-center gap-2 rounded-2xl px-5 py-3.5 text-xs font-bold transition ${
                      selected
                        ? 'bg-plum-700 text-white hover:bg-plum-800'
                        : 'border border-slate-300 bg-[#FAF8F5] text-slate-950 hover:bg-slate-100'
                    }`}
                  >
                    Sign Up for {tier.name.replace('Virtual Copy ', '')} <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Interactive 4-Tab Showcase: Clerking, Mnemonics, Study, Resources */}
      <section id="inside" className="border-y border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-6xl px-4 sm:px-6">
          <div className="max-w-2xl" data-reveal>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-plum-600">
              Inside the Virtual Copy
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold text-slate-950 sm:text-4xl">
              Four dedicated tabs built for how you actually work.
            </h2>
            <p className="mt-2 text-sm text-slate-600">
              Click a tab below to see what’s waiting inside your Hermosa workspace.
            </p>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12">
            <div className="space-y-2.5 lg:col-span-5">
              {WORKSPACE_PILLARS.map((pillar) => {
                const isActive = pillar.id === activePillarId;
                return (
                  <button
                    key={pillar.id}
                    type="button"
                    onClick={() => setActivePillarId(pillar.id)}
                    className={`w-full rounded-2xl border p-4 text-left transition ${
                      isActive
                        ? 'border-plum-700 bg-plum-700 text-white shadow-md'
                        : 'border-slate-200 bg-[#FAF8F5] text-slate-900 hover:bg-slate-100/80'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-bold">{pillar.tabName}</span>
                      <ArrowRight
                        className={`h-4 w-4 transition ${
                          isActive ? 'text-plum-300' : 'text-slate-400'
                        }`}
                      />
                    </div>
                    <p
                      className={`mt-1 text-xs leading-relaxed ${
                        isActive ? 'text-slate-300' : 'text-slate-600'
                      }`}
                    >
                      {pillar.headline}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-7">
              <div key={activePillarId} className="pillar-panel flex h-full flex-col justify-between rounded-3xl border border-slate-200 bg-[#FAF8F5] p-7 sm:p-8">
                <div>
                  <div className="inline-flex items-center gap-2 rounded-full bg-plum-700 px-3.5 py-1.5 text-xs font-bold text-white">
                    {pillarIcon(activePillar.id)}
                    <span>{activePillar.tabName} Tab</span>
                  </div>

                  <h3 className="mt-5 font-editorial text-2xl font-semibold text-slate-950 sm:text-3xl">
                    {activePillar.headline}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    {activePillar.description}
                  </p>
                </div>

                <div className="mt-8 rounded-2xl border border-slate-200/90 bg-white p-5 shadow-sm">
                  <p className="text-[11px] font-bold uppercase tracking-wider text-plum-600">
                    {activePillar.previewTitle}
                  </p>
                  <p className="mt-1.5 text-xs leading-relaxed text-slate-700 sm:text-sm">
                    {activePillar.previewBody}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How the Flow Works */}
      <section id="journey" className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
        <div className="max-w-2xl" data-reveal>
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-plum-600">
            Simple Flow
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-slate-950 sm:text-4xl">
            From payment to your phone or browser in three clear steps.
          </h2>
        </div>

        <div className="journey-grid relative mt-10 grid gap-6 md:grid-cols-3" data-reveal="line">
          <div className="tilt-card relative z-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" data-reveal="left" style={{ transitionDelay: '0ms' }}>
            <span className="font-mono text-xs font-bold text-plum-600">01 / SIGN UP FREE</span>
            <h3 className="mt-3 text-base font-bold text-slate-950">
              Create Your Account
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Sign up in seconds and step straight into your Hermosa dashboard to explore every
              feature.
            </p>
          </div>

          <div className="tilt-card relative z-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" data-reveal="up" style={{ transitionDelay: '150ms' }}>
            <span className="font-mono text-xs font-bold text-plum-600">02 / EXPLORE & ACTIVATE</span>
            <h3 className="mt-3 text-base font-bold text-slate-950">
              Download to Phone or Open Web
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Your dashboard gives you a clear <strong>Download to Phone</strong> button plus instant
              access to the <strong>Web Version</strong> on your device.
            </p>
          </div>

          <div className="tilt-card relative z-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-sm" data-reveal="right" style={{ transitionDelay: '300ms' }}>
            <span className="font-mono text-xs font-bold text-plum-600">03 / WORKSPACE</span>
            <h3 className="mt-3 text-base font-bold text-slate-950">
              Switch Across All Four Tabs
            </h3>
            <p className="mt-2 text-xs leading-relaxed text-slate-600 sm:text-sm">
              Move smoothly between <strong>Clerking</strong>, <strong>Mnemonics</strong>,{' '}
              <strong>Study</strong>, and <strong>Resources</strong> whenever you need them.
            </p>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="border-t border-slate-200/80 bg-white py-16">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.16em] text-plum-600">
            Questions & Answers
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold text-slate-950">
            Frequently asked questions
          </h2>

          <div data-reveal className="mt-8 divide-y divide-slate-200 rounded-3xl border border-slate-200 bg-[#FAF8F5]">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div key={item.q} className="p-5 sm:p-6">
                  <button
                    type="button"
                    onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                    className="flex w-full items-center justify-between gap-4 text-left"
                  >
                    <span className="text-sm font-bold text-slate-950 sm:text-base">
                      {item.q}
                    </span>
                    <ChevronDown
                      className={`h-4 w-4 shrink-0 text-slate-500 transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {isOpen && (
                    <p className="mt-3 text-xs leading-relaxed text-slate-600 sm:text-sm">
                      {item.a}
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Closing CTA Banner */}
      <section className="cta-band relative overflow-hidden bg-plum-700 py-14 text-white">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-4 sm:px-6 md:flex-row md:items-center">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-plum-300">
              Hermosa Clinical Companion
            </p>
            <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-4xl">
              Ready for your next ward round?
            </h2>
            <p className="mt-1.5 text-sm text-slate-300">
              Get the Virtual Copy for phone & web, or order the Physical Copy for bedside use.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => openVirtualCheckout(selectedTier)}
              className="inline-flex items-center gap-2 rounded-full bg-plum-300 px-6 py-3.5 text-xs font-bold text-slate-950 transition hover:bg-plum-200"
            >
              Sign Up Free <ArrowRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={openPhysicalOrder}
              className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/5 px-6 py-3.5 text-xs font-bold text-white transition hover:bg-white/10"
            >
              <Package className="h-4 w-4 text-plum-300" /> Order Physical Copy
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-[#FAF8F5] py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-xs text-slate-500 sm:flex-row sm:px-6">
          <div className="flex items-center gap-2">
            <img src="/brand/wordmark-plum.png" alt="Hermosa" className="h-6 w-auto" />
            <span>• Clinical Clerking Companion</span>
          </div>
          <div className="flex items-center gap-1.5">
            <ShieldCheck className="h-3.5 w-3.5 text-plum-600" />
            <span>Physical Copy & Virtual Copy</span>
          </div>
        </div>
      </footer>

      {/* Checkout / Sign-In / Physical Order Modal */}
      {modalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-plum-700/60 p-4 backdrop-blur-[2px]">
          <div className="max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl sm:p-7">
            <div className="flex items-start justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-plum-600">
                  {modalMode === 'virtual'
                    ? 'Free Account'
                    : modalMode === 'signin'
                    ? 'Account Sign In'
                    : 'Physical Copy Order'}
                </p>
                <h3 className="mt-0.5 font-editorial text-2xl font-semibold text-slate-950">
                  {modalMode === 'virtual'
                    ? 'Create your Hermosa account'
                    : modalMode === 'signin'
                    ? 'Sign In to Hermosa'
                    : 'Order Hermosa Physical Copy'}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {modalMode === 'virtual' && (
              <form onSubmit={handleVirtualSubmit} className="mt-5 space-y-4">
                <div className="rounded-2xl border border-plum-200 bg-plum-50/70 p-4 text-xs">
                  <div className="flex items-center justify-between font-bold text-slate-950">
                    <span>{activeTierObj.name}</span>
                    <span className="font-mono text-sm text-plum-700">
                      {activeTierObj.price} {activeTierObj.cadence}
                    </span>
                  </div>
                  <p className="mt-1 text-slate-600">
                    Signing up is free. Explore your dashboard first, then activate this plan when
                    you’re ready to start using it.
                  </p>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Amina Bello"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-plum-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email Address
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="amina@university.edu"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-plum-700 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Current Rotation
                  </label>
                  <select
                    value={rotation}
                    onChange={(e) => setRotation(e.target.value)}
                    className="mt-1 w-full rounded-xl border border-slate-300 bg-white px-3.5 py-2.5 text-sm focus:border-plum-700 focus:outline-none"
                  >
                    {ROTATIONS.map((r) => (
                      <option key={r} value={r}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-plum-700 py-3.5 text-sm font-bold text-white transition hover:bg-plum-800"
                >
                  Create Account & Open Dashboard <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {modalMode === 'signin' && (
              <form onSubmit={handleSignInSubmit} className="mt-5 space-y-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700">
                    Email or Full Name
                  </label>
                  <input
                    type="text"
                    required
                    value={signInValue}
                    onChange={(e) => setSignInValue(e.target.value)}
                    placeholder="Enter your email or name"
                    className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm focus:border-plum-700 focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-plum-700 py-3.5 text-sm font-bold text-white transition hover:bg-plum-800"
                >
                  Sign In to Dashboard <ArrowRight className="h-4 w-4" />
                </button>
              </form>
            )}

            {modalMode === 'physical' &&
              (orderConfirmed ? (
                <div className="mt-5 space-y-4">
                  <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-4 text-emerald-950">
                    <p className="text-sm font-bold">Order Request Confirmed</p>
                    <p className="mt-1 text-xs leading-relaxed text-emerald-800">
                      We’ve noted your order for <strong>{orderQuantity}</strong> physical
                      copy/copies for <strong>{orderName}</strong> ({orderLocation}).
                    </p>
                  </div>

                  <div className="flex flex-col gap-2.5 sm:flex-row">
                    <button
                      type="button"
                      onClick={() => openVirtualCheckout('pro_1000')}
                      className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-2xl bg-plum-700 px-4 py-3 text-xs font-bold text-white hover:bg-plum-800"
                    >
                      Also Get Virtual Copy
                    </button>
                    <button
                      type="button"
                      onClick={() => setModalOpen(false)}
                      className="rounded-2xl border border-slate-300 px-4 py-3 text-xs font-bold text-slate-700 hover:bg-slate-50"
                    >
                      Done
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handlePhysicalSubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-semibold text-slate-700">Full Name</label>
                    <input
                      type="text"
                      required
                      value={orderName}
                      onChange={(e) => setOrderName(e.target.value)}
                      placeholder="e.g. Yusuf Ibrahim"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div className="grid gap-3 sm:grid-cols-2">
                    <div>
                      <label className="block text-xs font-semibold text-slate-700">
                        Delivery City / Campus
                      </label>
                      <input
                        type="text"
                        required
                        value={orderLocation}
                        onChange={(e) => setOrderLocation(e.target.value)}
                        placeholder="e.g. Abuja / Wuse"
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-700">Quantity</label>
                      <input
                        type="number"
                        min={1}
                        max={100}
                        value={orderQuantity}
                        onChange={(e) => setOrderQuantity(Math.max(1, Number(e.target.value) || 1))}
                        className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Phone or Email (Optional)
                    </label>
                    <input
                      type="text"
                      value={orderContact}
                      onChange={(e) => setOrderContact(e.target.value)}
                      placeholder="For order updates"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-700">
                      Rotation or Delivery Notes
                    </label>
                    <input
                      type="text"
                      value={orderNotes}
                      onChange={(e) => setOrderNotes(e.target.value)}
                      placeholder="e.g. Medicine rotation or class order"
                      className="mt-1 w-full rounded-xl border border-slate-300 px-3.5 py-2.5 text-sm"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-plum-700 py-3.5 text-sm font-bold text-white transition hover:bg-plum-800"
                  >
                    Place Physical Copy Order <ArrowRight className="h-4 w-4" />
                  </button>
                </form>
              ))}
          </div>
        </div>
      )}
    </div>
  );
};
