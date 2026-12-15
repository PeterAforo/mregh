'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Hand, Smartphone, Glasses, Maximize2, Minimize2, ChevronLeft, ChevronRight, MapPin } from 'lucide-react';
import SplitHeading from '@/components/motion/SplitHeading';
import Magnetic from '@/components/motion/Magnetic';
import Counter from '@/components/motion/Counter';
import type { PanoramaHandle, PanoScene, Hotspot } from '@/components/three/PanoramaViewer';
import { useContent } from '@/lib/siteContent';
import PhotoPan from './PhotoPan';

/* ------------------------------------------------------------------
   Interactive 360° / VR hero.
   Visitors drag (or tilt their phone) to look around full 360° scenes,
   jump between spaces with on-scene hotspots or the scene chips, and
   step inside with a VR headset where WebXR is available.

   Scenes: add MRE's own equirectangular 360° photos (2:1, e.g. from an
   Insta360 or a phone's panorama mode) in the admin, stored in
   /public/panoramas. Until then the hero uses the illustrative Ghana
   scenes in DEFAULT_SCENES below.
   ------------------------------------------------------------------ */

const PanoramaViewer = dynamic(() => import('@/components/three/PanoramaViewer'), { ssr: false });

type Scene = PanoScene & { tag: string; blurb: string; still: string; place: string };

/* Default 360° scenes: AI-generated, illustrative Ghana scenes (they are not
   photos of real MRE projects). Files live in /public/panoramas. Replace them
   with MRE's own 360° photos in the admin ("360° Hero Scenes") when available.
   `still` is shown while a scene loads, and as a drag-to-pan photo on devices
   without WebGL. */
const pano = (file: string) => `/panoramas/${file}`;
const DEFAULT_SCENES: Scene[] = [
  {
    title: 'Residential street, Accra',
    tag: 'Exterior',
    place: 'Accra, Ghana',
    blurb: 'Modern apartments and offices on a palm-lined street: the kind of projects we design and build.',
    src: pano('ghana-street.jpg'),
    still: pano('ghana-street.jpg'),
    hotspots: [{ id: 'to-site', label: 'Step onto the building site', lon: 25, lat: 4, target: 1 }],
  },
  {
    title: 'Structure in progress',
    tag: 'Construction',
    place: 'Greater Accra',
    blurb: 'Concrete frame, blockwork and formwork: where engineering rigour and site supervision matter most.',
    src: pano('ghana-construction.jpg'),
    still: pano('ghana-construction.jpg'),
    hotspots: [
      { id: 'to-living', label: 'See the finished home', lon: 20, lat: 4, target: 2 },
      { id: 'back-ext', label: 'Back to the street', lon: 200, lat: 4, target: 0 },
    ],
  },
  {
    title: 'Finished living space',
    tag: 'Interior',
    place: 'Accra, Ghana',
    blurb: 'Light-filled family homes with Ghanaian craft and kente accents, finished by our in-house team.',
    src: pano('ghana-living-room.jpg'),
    still: pano('ghana-living-room.jpg'),
    hotspots: [
      { id: 'to-hotel', label: 'Visit the hotel suite', lon: 25, lat: 4, target: 3 },
      { id: 'back-site', label: 'Back to the building site', lon: 220, lat: 4, target: 1 },
    ],
  },
  {
    title: 'Hotel suite over the city',
    tag: 'Hospitality',
    place: 'Accra, Ghana',
    blurb: 'Hospitality fit-outs with the detailing and durability guests notice.',
    src: pano('ghana-hotel-suite.jpg'),
    still: pano('ghana-hotel-suite.jpg'),
    hotspots: [{ id: 'back-start', label: 'Start the tour again', lon: 25, lat: 4, target: 0 }],
  },
];
const SLIDE_MS = 7000;

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const UPLOADS_BASE = API_BASE.replace('/api', '');
const resolvePano = (src: string) =>
  /^(https?:|data:)/.test(src) || src.startsWith('/panoramas') || src.startsWith('/pano/') ? src : `${UPLOADS_BASE}/${src.replace(/^\//, '')}`;

/** 360° scenes from the CMS ("360° Hero Scenes" in the admin; marked with ctaLink '360' so old flat hero slides are ignored). Hotspots link each scene to the next and previous. */
function useScenes(): Scene[] {
  const [scenes, setScenes] = useState<Scene[]>(DEFAULT_SCENES);
  useEffect(() => {
    fetch(`${API_BASE}/hero?published=true`)
      .then((r) => (r.ok ? r.json() : []))
      .then((data: any[]) => {
        const list = (Array.isArray(data) ? data : []).filter((d) => d.image && d.ctaLink === '360').sort((a, b) => (a.order ?? 0) - (b.order ?? 0));
        if (!list.length) return;
        setScenes(
          list.map((d, i) => {
            const next = (i + 1) % list.length;
            const prev = (i - 1 + list.length) % list.length;
            const hotspots: Hotspot[] = list.length > 1 ? [{ id: `n${i}`, label: next === 0 ? 'Start the tour again' : list[next].title, lon: 25, lat: 6, target: next }] : [];
            if (list.length > 2 && prev !== next) hotspots.push({ id: `p${i}`, label: `Back: ${list[prev].title}`, lon: 205, lat: 6, target: prev });
            return {
              title: d.title,
              tag: d.subtitle || `Scene ${i + 1}`,
              blurb: d.description || '',
              src: resolvePano(d.image),
              still: DEFAULT_SCENES[i % DEFAULT_SCENES.length].still,
              place: DEFAULT_SCENES[i % DEFAULT_SCENES.length].place,
              hotspots,
            };
          }),
        );
      })
      .catch(() => {});
  }, []);
  return scenes;
}

function hasWebGL() {
  try {
    const c = document.createElement('canvas');
    return !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function HeroSection() {
  const scenes = useScenes();
  const c = useContent();
  const stats = [
    { to: c.num('stat_projects'), suffix: '+', label: 'Projects completed' },
    { to: c.num('stat_years'), suffix: '+', label: 'Years experience' },
    { to: c.num('stat_clients'), suffix: '+', label: 'Happy clients' },
    { to: c.num('stat_team'), suffix: '+', label: 'Expert team' },
  ];
  const sectionRef = useRef<HTMLElement>(null);
  const viewer = useRef<PanoramaHandle>(null);
  const [index, setIndex] = useState(0);
  const [mode, setMode] = useState<'pending' | 'pano' | 'still'>('pending');
  const [loaded, setLoaded] = useState(false);
  const [active, setActive] = useState(true);
  const [vr, setVr] = useState(false);
  const [touch, setTouch] = useState(false);
  const [gyroOn, setGyroOn] = useState(false);
  const [interacted, setInteracted] = useState(false);
  const [explore, setExplore] = useState(false); // hides the headline so the scene can be seen
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setMode(hasWebGL() ? 'pano' : 'still');
    setTouch(window.matchMedia('(pointer: coarse)').matches);
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
    const io = new IntersectionObserver(([e]) => setActive(e.isIntersecting), { threshold: 0.02 });
    if (sectionRef.current) io.observe(sectionRef.current);
    return () => io.disconnect();
  }, []);

  const hasPanos = scenes.some((x) => !!x.src);
  const showPano = mode === 'pano' && hasPanos;
  const go = (i: number) => setIndex((i + scenes.length) % scenes.length);
  const onHotspot = (h: Hotspot) => h.target !== undefined && go(h.target);
  const enableGyro = async () => {
    if (showPano) return setGyroOn((await viewer.current?.enableGyro()) ?? false);
    if (gyroOn) return setGyroOn(false);
    const DOE = (window as any).DeviceOrientationEvent;
    try {
      if (DOE && typeof DOE.requestPermission === 'function') setGyroOn((await DOE.requestPermission()) === 'granted');
      else setGyroOn(!!DOE);
    } catch {
      setGyroOn(false);
    }
  };

  const scene = scenes[index] ?? scenes[0];
  const sceneKey = scenes.map((x) => x.src).join('|');
  // when the CMS scenes arrive, restart the tour on the first one
  useEffect(() => {
    setIndex(0);
    setLoaded(false);
  }, [sceneKey]);
  // photo slideshow: auto-advance while the hero is on screen
  useEffect(() => {
    if (showPano || reduced || !active || interacted || gyroOn || scenes.length < 2) return;
    const t = window.setTimeout(() => setIndex((i) => (i + 1) % scenes.length), SLIDE_MS);
    return () => window.clearTimeout(t);
  }, [showPano, reduced, active, interacted, gyroOn, index, scenes.length]);

  return (
    <section
      ref={sectionRef}
      id="hero"
      className="relative h-[100svh] min-h-[640px] overflow-hidden bg-[#1a1a1a]"
      onPointerDown={() => setInteracted(true)}
    >
      {/* photo mode: real Ghana photos you can drag to look around */}
      {!showPano && mode !== 'pending' && (
        <AnimatePresence initial={false}>
          <motion.div key={`pan-${index}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0">
            <PhotoPan
              src={scene.still}
              alt={`${scene.title}, ${scene.place}`}
              active={active}
              reducedMotion={reduced}
              gyro={gyroOn}
              onInteract={() => setInteracted(true)}
              priority={index === 0}
            />
          </motion.div>
        </AnimatePresence>
      )}

      {/* still image: shown while the 360° scene loads */}
      <AnimatePresence initial={false}>
        {(mode === 'pending' || (showPano && !loaded)) && (
          <motion.div key={`still-${index}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 1 }} className="absolute inset-0">
            <Image src={scene.still} alt={`${scene.title}, ${scene.place}`} fill priority sizes="100vw" className="object-cover" />
          </motion.div>
        )}
      </AnimatePresence>

      {showPano && (
        <motion.div className="absolute inset-0" initial={{ opacity: 0 }} animate={{ opacity: loaded ? 1 : 0 }} transition={{ duration: 1.2 }}>
          <PanoramaViewer
            key={sceneKey}
            ref={viewer}
            scenes={scenes}
            index={index}
            reducedMotion={reduced}
            active={active}
            onHotspot={onHotspot}
            onLoaded={() => setLoaded(true)}
            onError={() => setMode('still')}
            onVRSupport={setVr}
          />
        </motion.div>
      )}

      {/* legibility gradients (never block dragging) */}
      <div aria-hidden className={`pointer-events-none absolute inset-0 bg-gradient-to-r from-black/70 via-black/25 to-transparent transition-opacity duration-700 ${explore ? 'opacity-0' : 'opacity-100'}`} />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-64 bg-gradient-to-t from-black/70 to-transparent" />
      <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-40 bg-gradient-to-b from-black/50 to-transparent" />

      {/* headline */}
      <motion.div
        animate={{ opacity: explore ? 0 : 1, x: explore ? -40 : 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="pointer-events-none absolute inset-0 z-10 flex items-center"
      >
        <div className="mx-auto w-full max-w-7xl px-6 pb-24 pt-16 sm:px-8 lg:px-12">
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.6 }} className="mb-6 flex items-center gap-4">
            <span className="h-px w-10 bg-white/70" />
            <span className="text-[12px] font-semibold uppercase tracking-[0.2em] text-white/90 sm:text-[14px] sm:tracking-[0.28em]">{c.text('hero_tagline')}</span>
          </motion.div>
          <SplitHeading
            as="h1"
            immediate
            delay={0.7}
            lines={[c.text('hero_title_1'), c.text('hero_title_2')].filter(Boolean)}
            highlightClassName="accent-serif pr-[0.06em] text-white"
            className="max-w-4xl font-display text-[clamp(3.25rem,8vw,7.75rem)] font-semibold !leading-[0.98] tracking-[-0.04em] !text-white"
          />
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.2 }} className="mt-7 max-w-lg text-lg !leading-relaxed text-white/85 sm:text-xl">
            {c.text('hero_intro')}
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 1.4 }} className="pointer-events-auto mt-9 flex flex-wrap items-center gap-4">
            <Magnetic>
              <Link href="/projects" className="group inline-flex items-center gap-3 rounded-full bg-brand-red px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-white hover:text-[#111]">
                Explore our projects <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            {showPano && (
              <button
                type="button"
                onClick={() => setExplore(true)}
                className="inline-flex items-center gap-2.5 rounded-full border border-white/45 bg-white/10 px-7 py-4 text-[15px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111]"
              >
                <span className="relative flex h-2.5 w-2.5"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-brand-red opacity-75 motion-reduce:hidden" /><span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-brand-red" /></span>
                Take the 360° tour
              </button>
            )}
          </motion.div>
        </div>
      </motion.div>

      {/* drag hint */}
      <AnimatePresence>
        {(showPano ? loaded : mode === 'still') && !interacted && !gyroOn && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            transition={{ delay: 1.5 }}
            className="pointer-events-none absolute left-1/2 top-[18%] z-10 flex -translate-x-1/2 items-center gap-3 rounded-full bg-black/40 px-5 py-3 text-[14px] font-medium text-white backdrop-blur-md md:flex lg:left-[68%]"
          >
            <motion.span animate={{ x: [-6, 6, -6] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}>
              <Hand size={18} />
            </motion.span>
            {touch ? 'Swipe to look around' : 'Drag to look around'}
          </motion.div>
        )}
      </AnimatePresence>

      {/* tour panel: current scene + controls */}
      <div className="pointer-events-none absolute inset-x-0 bottom-[104px] z-20 lg:bottom-[124px]">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-6 sm:px-8 lg:flex-row lg:items-end lg:justify-between lg:px-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: explore ? 1 : 0, y: explore ? 0 : 16 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.5 }}
              className="max-w-md"
              aria-live="polite"
            >
              <div className="text-[14px] font-semibold uppercase tracking-[0.2em] text-white/70">
                {String(index + 1).padStart(2, '0')} / {String(scenes.length).padStart(2, '0')} · {scene.tag}
              </div>
              <h2 className="mt-2 font-display text-[clamp(2rem,4.5vw,3.75rem)] font-semibold !leading-none tracking-[-0.04em] !text-white">{scene.title}</h2>
              <p className="mt-3 text-[16px] text-white/80">{scene.blurb}</p>
              {scene.src.startsWith('/panoramas/ghana-') && <p className="mt-2 text-[12px] uppercase tracking-[0.16em] text-white/50">Illustrative 360° scene</p>}
            </motion.div>
          </AnimatePresence>

          <div className={`pointer-events-auto flex-wrap items-center gap-2 ${explore ? 'flex' : 'hidden lg:flex'}`}>
            {!showPano && (
              <AnimatePresence mode="wait">
                <motion.span
                  key={scene.place}
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -6 }}
                  transition={{ duration: 0.4 }}
                  className="mr-2 inline-flex h-11 items-center gap-2 rounded-full bg-black/30 px-4 text-[14px] font-medium text-white/90 backdrop-blur-md"
                >
                  <MapPin size={15} className="text-brand-red" /> {scene.place}
                </motion.span>
              </AnimatePresence>
            )}
            <button type="button" aria-label="Previous scene" onClick={() => go(index - 1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111]">
              <ChevronLeft size={18} />
            </button>
            <div className="hidden gap-1.5 rounded-full bg-black/30 p-1.5 backdrop-blur-md sm:flex">
              {scenes.map((s, i) => (
                <button
                  key={s.title}
                  type="button"
                  onClick={() => {
                    go(i);
                    if (showPano) setExplore(true);
                  }}
                  aria-pressed={i === index}
                  className={`rounded-full px-4 py-2 text-[14px] font-semibold transition-colors ${i === index ? 'bg-white text-[#111]' : 'text-white/80 hover:text-white'}`}
                >
                  {s.tag}
                </button>
              ))}
            </div>
            <button type="button" aria-label="Next scene" onClick={() => go(index + 1)} className="grid h-11 w-11 place-items-center rounded-full bg-white/15 text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111]">
              <ChevronRight size={18} />
            </button>

            {!showPano && touch && (
              <button
                type="button"
                onClick={enableGyro}
                aria-pressed={gyroOn}
                className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-[14px] font-semibold backdrop-blur-md transition-colors ${gyroOn ? 'bg-white text-[#111]' : 'bg-white/15 text-white hover:bg-white hover:text-[#111]'}`}
              >
                <Smartphone size={16} /> {gyroOn ? 'Motion on' : 'Use motion'}
              </button>
            )}
            {showPano && (
              <>
                <span className="mx-1 hidden h-6 w-px bg-white/25 sm:block" />
                <button
                  type="button"
                  onClick={() => setExplore((v) => !v)}
                  className="inline-flex h-11 items-center gap-2 rounded-full bg-white/15 px-4 text-[14px] font-semibold text-white backdrop-blur-md transition-colors hover:bg-white hover:text-[#111]"
                >
                  {explore ? <Minimize2 size={16} /> : <Maximize2 size={16} />} {explore ? 'Show intro' : 'Explore'}
                </button>
                {touch && (
                  <button
                    type="button"
                    onClick={enableGyro}
                    aria-pressed={gyroOn}
                    className={`inline-flex h-11 items-center gap-2 rounded-full px-4 text-[14px] font-semibold backdrop-blur-md transition-colors ${gyroOn ? 'bg-white text-[#111]' : 'bg-white/15 text-white hover:bg-white hover:text-[#111]'}`}
                  >
                    <Smartphone size={16} /> {gyroOn ? 'Motion on' : 'Use motion'}
                  </button>
                )}
                {vr && (
                  <button
                    type="button"
                    onClick={() => viewer.current?.enterVR()}
                    className="inline-flex h-11 items-center gap-2 rounded-full bg-brand-red px-4 text-[14px] font-semibold text-white transition-colors hover:bg-white hover:text-[#111]"
                  >
                    <Glasses size={16} /> Enter VR
                  </button>
                )}
              </>
            )}
          </div>
        </div>
      </div>

      {/* stats */}
      <div className="absolute inset-x-0 bottom-0 z-20 border-t border-white/15 bg-black/30 backdrop-blur-md">
        <div className="mx-auto grid max-w-7xl grid-cols-4 px-6 sm:px-8 lg:px-12">
          {stats.map((s, i) => (
            <div key={s.label} className={`py-4 lg:py-6 ${i > 0 ? 'border-l border-white/15 pl-3 sm:pl-6 lg:pl-8' : ''}`}>
              <Counter to={s.to} suffix={s.suffix} className="block font-display text-2xl font-semibold leading-none tracking-[-0.03em] text-white sm:text-3xl lg:text-[2.75rem]" />
              <span className="mt-1.5 block text-[12px] leading-4 text-white/70 sm:text-[14px]">{s.label}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
