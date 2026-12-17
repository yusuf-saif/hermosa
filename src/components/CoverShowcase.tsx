import React from 'react';

const EDITIONS: { id: string; label: string; count: number }[] = [
  { id: 'future-doctor', label: 'Future Doctor', count: 4 },
  { id: 'doctor-loading', label: 'Doctor Loading', count: 3 },
  { id: 'wave', label: 'Wave', count: 6 },
];

const COVERS = EDITIONS.flatMap((e) =>
  Array.from({ length: e.count }, (_, i) => ({
    src: `/brand/covers/${e.id}-0${i + 1}.webp`,
    label: e.label,
  })),
);

/**
 * Scroll-driven 3D carousel: the section is tall and its stage is sticky,
 * so scrolling spins a ring of every Hermosa cover edition (driven by --p from useScrollFx).
 */
export const CoverShowcase: React.FC = () => {
  const step = 360 / COVERS.length;

  return (
    <section id="covers" data-scroll-track className="cover-showcase relative bg-plum-700 text-white">
      <div className="cover-sticky">
        <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-plum-200">
            Cover Editions
          </p>
          <h2 className="mt-2 font-editorial text-3xl font-semibold sm:text-5xl">
            Pick the journal that feels like you.
          </h2>
          <p className="mx-auto mt-3 max-w-lg text-sm text-plum-100/80">
            {EDITIONS.map((e) => e.label).join(' · ')} — {COVERS.length} designs, same structured
            clerking inside.
          </p>
        </div>

        <div className="cover-ring-stage" aria-hidden>
          <div className="cover-ring">
            {COVERS.map((c, i) => (
              <div
                key={c.src}
                className="cover-card"
                style={{ '--a': `${i * step}deg` } as React.CSSProperties}
              >
                <img src={c.src} alt="" loading="lazy" draggable={false} />
                <span>{c.label}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="cover-progress" aria-hidden>
          <div />
        </div>
      </div>
    </section>
  );
};
