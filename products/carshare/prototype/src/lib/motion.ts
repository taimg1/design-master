import type React from 'react';
/** Motion plays for people, not for capture tools: off under prefers-reduced-motion and under automation. */
export function motionAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  return !navigator.webdriver && !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/** Marks every [data-reveal] block with data-revealed as soon as its top is 80 px into the screen (tall blocks too). */
export function observeReveals(root: ParentNode = document): () => void {
  const els = [...root.querySelectorAll<HTMLElement>('[data-reveal]')];
  const io = new IntersectionObserver(entries => {
    for (const e of entries) if (e.isIntersecting) { e.target.setAttribute('data-revealed', ''); io.unobserve(e.target); }
  }, { threshold: 0, rootMargin: '0px 0px -80px 0px' });
  els.forEach(el => io.observe(el));
  return () => io.disconnect();
}

/** Stagger index for a .rv / .intro-type element: delay = i × 150 ms (the stagger token). */
export const stagger = (i: number) => ({ '--i': i }) as React.CSSProperties;
