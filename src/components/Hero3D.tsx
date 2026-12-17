import React, { useEffect, useState } from 'react';
import { Globe, Smartphone } from 'lucide-react';
import { useTilt } from '../hooks/useLandingMotion';

const COVERS = [
  { src: '/brand/covers/future-doctor.webp', label: 'Future Doctor' },
  { src: '/brand/covers/doctor-loading.webp', label: 'Doctor Loading' },
  { src: '/brand/covers/wave.webp', label: 'Wave' },
  { src: '/brand/covers/future-doctor-noir.webp', label: 'Future Doctor · Noir' },
];

/** CSS-3D hero scene: the real Hermosa journal (cycling cover editions) plus a floating phone. */
export const Hero3D: React.FC = () => {
  const stageRef = useTilt<HTMLDivElement>(9);
  const [cover, setCover] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = window.setInterval(() => setCover((c) => (c + 1) % COVERS.length), 3800);
    return () => window.clearInterval(id);
  }, []);

  return (
    <div ref={stageRef} className="hero3d-stage relative mx-auto h-[440px] w-full max-w-[460px]">
      <div className="hero3d-glow" aria-hidden />

      <div className="hero3d-scene">
        {/* Journal */}
        <div className="hero3d-book">
          <div className="book-face book-front">
            {COVERS.map((c, i) => (
              <img
                key={c.src}
                src={c.src}
                alt={i === cover ? `Hermosa journal — ${c.label} cover` : ''}
                className={`book-cover-img ${i === cover ? 'is-active' : ''}`}
                draggable={false}
              />
            ))}
            <div className="book-sheen" aria-hidden />
          </div>
          <div className="book-face book-spine">
            <img src="/brand/logomark-lilac.png" alt="" className="h-6 w-auto" />
            <span>HERMOSA</span>
          </div>
          <div className="book-face book-pages" />
          <div className="book-face book-top" />
          <div className="book-face book-back" />
        </div>

        {/* Phone */}
        <div className="hero3d-phone">
          <div className="mx-auto mb-2.5 h-1 w-8 rounded-full bg-plum-100" />
          <div className="flex items-center gap-1.5">
            <img src="/brand/logomark-plum.png" alt="" className="h-4 w-auto" />
            <p className="text-[10px] font-bold uppercase tracking-wider text-plum-600">Virtual Copy</p>
          </div>
          <p className="mt-1 text-xs font-bold text-plum-900">Dashboard</p>
          <div className="mt-2.5 space-y-1.5">
            <div className="flex items-center gap-1.5 rounded-xl bg-plum-700 px-2.5 py-2 text-[10px] font-semibold text-white">
              <Smartphone className="h-3 w-3 shrink-0 text-plum-200" />
              <span className="truncate">Download to Phone</span>
            </div>
            <div className="flex items-center gap-1.5 rounded-xl border border-plum-100 bg-plum-50 px-2.5 py-1.5 text-[10px] font-semibold text-plum-800">
              <Globe className="h-3 w-3 shrink-0 text-plum-600" />
              <span className="truncate">Web Version</span>
            </div>
          </div>
          <div className="mt-3 grid grid-cols-2 gap-1 text-[9px] font-semibold text-slate-600">
            {['Clerking', 'Mnemonics', 'Study', 'Resources'].map((t, i) => (
              <span
                key={t}
                className={`phone-chip rounded px-1.5 py-1 text-center ${
                  i === 0 ? 'bg-plum-100 text-plum-800' : 'bg-slate-100'
                }`}
                style={{ animationDelay: `${i * 0.9}s` }}
              >
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="hero3d-badge badge-a">✓ Offline-first</div>
        <div className="hero3d-badge badge-b">{COVERS[cover].label} edition</div>
      </div>

      <div className="hero3d-shadow" aria-hidden />
    </div>
  );
};
