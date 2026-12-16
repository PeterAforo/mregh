'use client';
import { useEffect, useRef } from 'react';
import Image from 'next/image';

/* ------------------------------------------------------------------
   Drag-to-explore photo.
   The photo is wider than the screen; visitors drag (or swipe, or tilt
   their phone when motion is on) to look left and right, with inertia.
   When nobody is touching it, it drifts slowly from side to side.
   ------------------------------------------------------------------ */

type Props = {
  src: string;
  alt: string;
  active: boolean; // false when the hero is off screen: stop animating
  reducedMotion: boolean;
  gyro: boolean;
  onInteract?: () => void;
  priority?: boolean;
};

const WIDTH = 1.6; // photo width as a multiple of the screen width

export default function PhotoPan({ src, alt, active, reducedMotion, gyro, onInteract, priority }: Props) {
  const wrap = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const state = useRef({ pos: 0.5, vel: 0, drag: false, lastX: 0, lastT: 0, idleSince: 0, dir: 1, tilt: null as number | null });
  const cb = useRef(onInteract);
  cb.current = onInteract;

  // pointer dragging
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const s = state.current;
    const range = () => el.clientWidth * (WIDTH - 1);

    const down = (e: PointerEvent) => {
      if (e.button !== 0) return;
      s.drag = true;
      s.vel = 0;
      s.lastX = e.clientX;
      s.lastT = performance.now();
      cb.current?.();
    };
    const move = (e: PointerEvent) => {
      if (!s.drag) return;
      const now = performance.now();
      const dx = e.clientX - s.lastX;
      const r = range() || 1;
      s.pos = Math.min(1, Math.max(0, s.pos - dx / r));
      s.vel = (-dx / r) / Math.max(1, now - s.lastT) * 16;
      s.lastX = e.clientX;
      s.lastT = now;
    };
    const up = () => {
      if (!s.drag) return;
      s.drag = false;
      s.idleSince = performance.now();
    };
    el.addEventListener('pointerdown', down);
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
    window.addEventListener('pointercancel', up);
    return () => {
      el.removeEventListener('pointerdown', down);
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
      window.removeEventListener('pointercancel', up);
    };
  }, []);

  // phone tilt
  useEffect(() => {
    if (!gyro) {
      state.current.tilt = null;
      return;
    }
    const on = (e: DeviceOrientationEvent) => {
      if (e.gamma == null) return;
      // tilt between -25° and 25° sweeps the whole photo
      state.current.tilt = Math.min(1, Math.max(0, (e.gamma + 25) / 50));
    };
    window.addEventListener('deviceorientation', on);
    return () => window.removeEventListener('deviceorientation', on);
  }, [gyro]);

  // animation loop
  useEffect(() => {
    if (!active) return;
    const s = state.current;
    let raf = 0;
    const tick = () => {
      const el = wrap.current;
      const img = inner.current;
      if (el && img) {
        if (!s.drag) {
          if (s.tilt != null) {
            s.pos += (s.tilt - s.pos) * 0.08;
            s.vel = 0;
          } else if (Math.abs(s.vel) > 0.00005) {
            s.pos += s.vel;
            s.vel *= 0.94; // inertia
          } else if (!reducedMotion && performance.now() - s.idleSince > 2500) {
            s.pos += 0.0004 * s.dir; // slow drift
          }
          if (s.pos <= 0 || s.pos >= 1) {
            s.pos = Math.min(1, Math.max(0, s.pos));
            s.vel = 0;
            s.dir = s.pos <= 0 ? 1 : -1;
          }
        }
        const x = -s.pos * el.clientWidth * (WIDTH - 1);
        img.style.transform = `translate3d(${x}px,0,0)`;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [active, reducedMotion]);

  return (
    <div ref={wrap} className="absolute inset-0 cursor-grab touch-pan-y select-none overflow-hidden active:cursor-grabbing">
      <div ref={inner} className="absolute inset-y-0 left-0 will-change-transform" style={{ width: `${WIDTH * 100}%` }}>
        <Image src={src} alt={alt} fill priority={priority} sizes="160vw" draggable={false} className="pointer-events-none object-cover" />
      </div>
    </div>
  );
}
