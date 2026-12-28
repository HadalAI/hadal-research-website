'use client';

import { useEffect, useRef, useState } from 'react';

export default function PufferCompanion() {
  const ref = useRef<HTMLButtonElement>(null);
  const [poked, setPoked] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    let raf = 0;
    const move = (e: PointerEvent) => {
      const x = e.clientX / window.innerWidth - 0.5;
      const y = e.clientY / window.innerHeight - 0.5;
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        el.style.setProperty('--pull-x', `${(x * 16).toFixed(1)}px`);
        el.style.setProperty('--pull-y', `${(y * 10).toFixed(1)}px`);
        el.style.setProperty('--tilt', `${(x * 8).toFixed(1)}deg`);
      });
    };
    window.addEventListener('pointermove', move, { passive: true });
    return () => {
      window.removeEventListener('pointermove', move);
      cancelAnimationFrame(raf);
    };
  }, []);

  const poke = () => {
    setPoked(false);
    window.setTimeout(() => setPoked(true), 20);
  };

  return (
    <button
      ref={ref}
      type="button"
      className={`puffer-companion${poked ? ' is-poked' : ''}`}
      onClick={poke}
      onAnimationEnd={() => setPoked(false)}
      aria-label="Poke the Hadal pufferfish"
    >
      <span className="puffer-inner">
        <img src="/pufferfish.svg" alt="" width={390} height={340} />
      </span>
      <span className="puffer-bubble" aria-hidden="true" />
    </button>
  );
}
