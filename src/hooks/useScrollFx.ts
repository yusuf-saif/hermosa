import { useEffect } from 'react';

/**
 * Publishes scroll-linked CSS variables on <html>:
 *  --page-p  0→1 across the whole page (progress bar)
 *  --hero-p  0→1 while the hero scrolls out of view (parallax)
 * and --p (0→1) on every [data-scroll-track] element as it passes through the viewport.
 */
export function useScrollFx() {
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const root = document.documentElement;
    let frame = 0;

    const update = () => {
      frame = 0;
      const vh = window.innerHeight;
      const max = root.scrollHeight - vh;
      root.style.setProperty('--page-p', String(max > 0 ? window.scrollY / max : 0));

      const hero = document.getElementById('top');
      if (hero) {
        const p = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
        root.style.setProperty('--hero-p', p.toFixed(4));
      }

      document.querySelectorAll<HTMLElement>('[data-scroll-track]').forEach((el) => {
        const r = el.getBoundingClientRect();
        const total = r.height - vh;
        const p = total > 0 ? -r.top / total : (vh - r.top) / (vh + r.height);
        el.style.setProperty('--p', Math.min(1, Math.max(0, p)).toFixed(4));
      });
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);
}
