/**
 * Initializes lightweight scroll-linked GPU parallax on Company page background
 * facets and updates the `.is-active` scroll focus inside sticky split sections.
 * Respects `prefers-reduced-motion: reduce`.
 */
export function initCompanyScrollEffects(): void {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

  const heroSec = document.querySelector<HTMLElement>(
    '.ab-hero, .ap-hero, .pr-hero, .tc-hero, .fq-hero, .co-hero, .gd-hero, .gi-hero, .rs-hero, .ri-hero, .ow-hero',
  );
  const philSec = document.querySelector<HTMLElement>('[data-parallax-facets]');
  const buildSec = document.querySelector<HTMLElement>('[data-sticky-section]');
  const buildRows = Array.from(document.querySelectorAll<HTMLElement>('[data-build-row]'));

  if (!heroSec && !philSec && !buildSec) return;

  let rafId = 0;
  const clamp = (val: number, min: number, max: number) => Math.max(min, Math.min(max, val));

  const updateScrollEffects = () => {
    rafId = 0;
    const vh = window.innerHeight || 1;

    if (heroSec) {
      const rect = heroSec.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        const progress = clamp(-rect.top / Math.max(rect.height, 1), 0, 1);
        heroSec.style.setProperty('--ab-hero-shift', `${(progress * 36).toFixed(1)}px`);
      }
    }

    if (philSec) {
      const rect = philSec.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / vh;
        philSec.style.setProperty('--ab-facet-1-shift', `${(-centerOffset * 34).toFixed(1)}px`);
        philSec.style.setProperty('--ab-facet-2-shift', `${(centerOffset * 26).toFixed(1)}px`);
      }
    }

    if (buildSec) {
      const rect = buildSec.getBoundingClientRect();
      if (rect.bottom > 0 && rect.top < vh) {
        const centerOffset = (rect.top + rect.height * 0.5 - vh * 0.5) / Math.max(vh, 1);
        buildSec.style.setProperty('--ab-shard-shift', `${(clamp(centerOffset, -1, 1) * 42).toFixed(1)}px`);

        if (buildRows.length > 0) {
          const focusLine = vh * 0.44;
          let bestRow: HTMLElement | null = null;
          let bestDist = Infinity;
          for (const row of buildRows) {
            const r = row.getBoundingClientRect();
            const dist = Math.abs(r.top + r.height * 0.5 - focusLine);
            if (dist < bestDist) {
              bestDist = dist;
              bestRow = row;
            }
          }
          if (bestRow) {
            for (const row of buildRows) {
              row.classList.toggle('is-active', row === bestRow);
            }
          }
        }
      }
    }
  };

  const queueUpdate = () => {
    if (!rafId) rafId = window.requestAnimationFrame(updateScrollEffects);
  };

  window.addEventListener('scroll', queueUpdate, { passive: true });
  window.addEventListener('resize', queueUpdate, { passive: true });
  updateScrollEffects();
}
