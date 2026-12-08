'use client';
import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, ArrowRight } from 'lucide-react';

const slides = [
  {
    label: 'interior',
    title: 'design agency',
    description: 'Right design and right ideas matter a lot of in interior design business. A style that makes a statement.',
    image: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=1920&q=80',
  },
  {
    label: 'Innovative',
    title: 'Interior Design',
    description: 'Right design and right ideas matter a lot of in interior design business. A style that makes a statement.',
    image: 'https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?w=1920&q=80',
  },
  {
    label: 'Elegant &',
    title: 'Unique Design',
    description: 'Right design and right ideas matter a lot of in interior design business. A style that makes a statement.',
    image: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1920&q=80',
  },
];

const services = [
  { numb: '01', title: 'Architecture', description: 'Cras mollis turpis a ipsum ultes, nec cond imentum ipsum consequat.' },
  { numb: '02', title: 'Interior Design', description: 'Cras mollis turpis a ipsum ultes, nec cond imentum ipsum consequat.' },
  { numb: '03', title: '3D Modeling', description: 'Cras mollis turpis a ipsum ultes, nec cond imentum ipsum consequat.' },
];

const portfolio = [
  { tab: 'tab-1', subtitle: 'Interior', title: 'Exterior Designs', image: 'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1920&q=80' },
  { tab: 'tab-2', subtitle: 'Interior', title: 'Maroon Beach Hotel', image: 'https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=1920&q=80' },
  { tab: 'tab-3', subtitle: 'Interior', title: 'Apartment Renovation', image: 'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=1920&q=80' },
  { tab: 'tab-4', subtitle: 'Interior', title: 'Modern Minimalist House', image: 'https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1920&q=80' },
];

const process = [
  { numb: '01', title: 'Concept', image: 'https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=400&q=80' },
  { numb: '02', title: 'Design Process', image: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=400&q=80' },
  { numb: '03', title: 'Supervision', image: 'https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=400&q=80' },
  { numb: '04', title: 'Budget Planning', image: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=400&q=80' },
];

const testimonials = [
  { name: 'Mitchl Jhon', role: 'Envato Customer', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80' },
  { name: 'Jane Smith', role: 'Envato Customer', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80' },
  { name: 'Alison Clutcher', role: 'Envato Customer', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&q=80' },
  { name: 'Peter Jefferson', role: 'Envato Customer', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80' },
];

const team = [
  { name: 'Hasib Sharif', role: 'General Manager', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&q=80' },
  { name: 'Jonson Leo', role: 'Founder', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&q=80' },
  { name: 'Leio Man', role: 'Founder', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?w=400&q=80' },
  { name: 'Robert Front', role: 'CEO Founder', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&q=80' },
  { name: 'Legender Mao', role: '3D Visualization', img: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&q=80' },
  { name: 'Matt Huk', role: '3D Visualization', img: 'https://images.unsplash.com/photo-1599566150163-29194dcaad36?w=400&q=80' },
];

export default function ArchoHome() {
  const [current, setCurrent] = useState(0);
  const [previous, setPrevious] = useState(0);

  const goTo = (index: number) => {
    setCurrent((c) => {
      setPrevious(c);
      return index;
    });
  };

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent((c) => {
        setPrevious(c);
        return (c + 1) % slides.length;
      });
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  const next = () => goTo((current + 1) % slides.length);
  const prev = () => goTo((current - 1 + slides.length) % slides.length);
  const [activeTab, setActiveTab] = useState('tab-1');

  const [teamIndex, setTeamIndex] = useState(0);
  const teamNext = () => setTeamIndex((i) => (i + 1) % team.length);
  const teamPrev = () => setTeamIndex((i) => (i - 1 + team.length) % team.length);

  useEffect(() => {
    const timer = setInterval(() => {
      setTeamIndex((i) => (i + 1) % team.length);
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  const [tIndex, setTIndex] = useState(0);
  const tNext = () => setTIndex((i) => (i + 2) % testimonials.length);
  const tPrev = () => setTIndex((i) => (i - 2 + testimonials.length) % testimonials.length);

  return (
    <>
      {/* Hero Slider — dark navy left panel with image on the right */}
      <header className="relative h-screen min-h-[700px] overflow-hidden bg-black">
        {/* Right-side slide image */}
        <div className="absolute inset-y-0 left-0 lg:left-[30%] right-0 overflow-hidden">
          {/* Base layer: previous slide stays fully visible underneath */}
          <div className="absolute inset-0">
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slides[previous].image})` }}
            />
            <div className="absolute inset-0 bg-black/40 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/30 lg:to-black/20" />
          </div>

          {/* Top layer: current slide scrolls up over the previous one */}
          <motion.div
            key={current}
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ duration: 0.9, ease: [0.65, 0, 0.35, 1] }}
            className="absolute inset-0 z-10"
          >
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{ backgroundImage: `url(${slides[current].image})` }}
            />
            <div className="absolute inset-0 bg-black/40 lg:bg-gradient-to-r lg:from-black/80 lg:via-black/30 lg:to-black/20" />
          </motion.div>
        </div>

        {/* Solid black left panel */}
        <div className="absolute inset-y-0 left-0 w-full lg:w-[30%] bg-black/95 lg:bg-black" />

        {/* Slide counter */}
        <div className="absolute top-1/4 right-[12%] z-20 hidden lg:flex items-baseline gap-2 text-white font-display">
          <span className="text-6xl">{current + 1}</span>
          <span className="text-white/50 text-xl">/ {slides.length}</span>
        </div>

        {/* Caption — sits over the panel edge */}
        <div className="relative z-10 h-full flex items-center">
          <div className="w-full max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
            <div className="max-w-lg">
              <AnimatePresence mode="wait">
                <motion.div
                  key={current}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.5 }}
                  className="relative py-14 px-10"
                >
                  <span className="absolute top-0 left-0 w-14 h-px bg-white/30" />
                  <span className="absolute top-0 left-0 w-px h-14 bg-white/30" />
                  <span className="absolute bottom-0 right-0 w-14 h-px bg-white/30" />
                  <span className="absolute bottom-0 right-0 w-px h-14 bg-white/30" />

                  <h5 className="text-[#bfa065] text-xs md:text-sm uppercase tracking-[0.5em] mb-4">{slides[current].label}</h5>
                  <h1 className="text-white font-display text-5xl md:text-6xl lg:text-7xl uppercase tracking-wide leading-none mb-6">
                    {slides[current].title}
                  </h1>
                  <p className="text-white/60 text-sm md:text-base max-w-md mb-8 leading-relaxed">
                    {slides[current].description}
                  </p>
                  <Link
                    href="/projects"
                    className="inline-flex items-center gap-3 bg-brand-red text-white px-8 py-3.5 text-[11px] uppercase tracking-[0.25em] font-semibold hover:bg-[#a88a4f] transition-all duration-300"
                  >
                    Discover Work
                  </Link>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>

        {/* Slider arrows — bottom right */}
        <div className="absolute right-6 bottom-8 z-20 hidden lg:flex flex-col gap-3">
          <button onClick={prev} className="w-11 h-11 border border-white/25 text-white hover:bg-white hover:text-black flex items-center justify-center transition-all">
            <ChevronUp size={16} />
          </button>
          <button onClick={next} className="w-11 h-11 border border-white/25 text-white hover:bg-white hover:text-black flex items-center justify-center transition-all">
            <ChevronDown size={16} />
          </button>
        </div>
      </header>

      {/* Services Strip — cream block overlapping the hero bottom */}
      <section className="bg-white relative">
        <div className="relative z-30 -mt-32 w-full lg:w-[80%] bg-brand-red">
          <div className="grid md:grid-cols-3 px-6 sm:px-8 lg:pl-12 py-8">
            {services.map((s, i) => (
              <motion.div
                key={s.numb}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="p-[54px] lg:p-[62px]"
              >
                <h6 className="text-white text-sm font-semibold uppercase tracking-wide mb-4 flex items-center gap-4">
                  <span className="text-white font-display text-3xl leading-none">{s.numb}</span>
                  <span className="w-8 h-px bg-white/60" />
                  {s.title}
                </h6>
                <p className="text-white/80 text-sm leading-relaxed">{s.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* About */}
      <section className="py-24 lg:py-32 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-4 mb-6">
                <span className="w-10 h-px bg-charcoal" />
                <span className="text-[#bfa065] text-[11px] font-bold uppercase tracking-[0.35em]">About Us</span>
              </div>
              <h2 className="text-charcoal font-serif text-4xl lg:text-5xl leading-tight mb-6">
                Best Designers <br /> Architectures for You.
              </h2>
              <p className="text-slate-400 leading-loose mb-8">
                Architecture bibendum pharetra eleifend. Suspendisse vel volutpat purus, sit amet bibendum nisl. Cras mollis turpis a ipsum ultes, nec condimentum ipsum consequat. Mauris vitae consequat nibh, vitae interdum mi.
              </p>
              <div className="flex flex-wrap items-center gap-3 mb-10 text-charcoal text-[11px] font-semibold uppercase tracking-[0.3em]">
                <span>Architecture</span>
                <span className="text-slate-300 font-normal">/</span>
                <span>Interior Design</span>
                <span className="text-slate-300 font-normal">/</span>
                <span>Furniture</span>
              </div>
              <Link
                href="/about"
                className="inline-flex items-center gap-3 bg-brand-red text-white px-10 py-4 text-[11px] font-bold uppercase tracking-[0.25em] hover:bg-charcoal transition-all duration-300"
              >
                Read More
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative"
            >
              <div className="grid grid-cols-2 gap-5">
                <div className="h-36 self-end bg-[radial-gradient(#d9d9d9_1px,transparent_1px)] [background-size:6px_6px]" />
                <div className="relative h-72 overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80" alt="about" fill className="object-cover" />
                </div>
                <div className="relative h-64 overflow-hidden">
                  <Image src="https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=800&q=80" alt="about" fill className="object-cover" />
                </div>
                <div className="relative h-64 bg-white shadow-[0_10px_40px_rgba(0,0,0,0.06)] p-5">
                  <div className="w-full h-full border border-slate-200 flex flex-col items-start justify-center px-6">
                    <div className="text-charcoal font-serif text-6xl leading-none mb-3">21</div>
                    <div className="text-charcoal text-xs tracking-wide">Years Of Experience</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Portfolio */}
      <section className="relative h-[600px] lg:h-[700px] overflow-hidden bg-[#111]">
        <div className="absolute inset-0">
          {portfolio.map((p) => (
            <div
              key={p.tab}
              className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${activeTab === p.tab ? 'opacity-100' : 'opacity-0'}`}
              style={{ backgroundImage: `url(${p.image})` }}
            />
          ))}
          <div className="absolute inset-0 bg-black/35" />
        </div>

        <div className="relative z-10 h-full flex flex-col lg:flex-row">
          {portfolio.map((p, i) => (
            <Link
              key={p.tab}
              href="/projects"
              onMouseEnter={() => setActiveTab(p.tab)}
              className={`flex-1 flex flex-col justify-between p-8 lg:p-12 text-left border-b lg:border-b-0 lg:border-r border-white/10 transition-all duration-500 ${activeTab === p.tab ? 'bg-black/40' : 'bg-transparent hover:bg-white/5'}`}
            >
              <div>
                <h6 className="text-[#bfa065] text-xs uppercase tracking-[0.2em] mb-3">{p.subtitle}</h6>
                <h5 className="text-white font-display text-2xl lg:text-3xl uppercase tracking-wide">{p.title}</h5>
              </div>
              <div className="flex items-center gap-2 text-white/70 text-xs uppercase tracking-wider group-hover:text-white transition-colors">
                View Project <ArrowRight size={14} />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* Process */}
      <section className="py-24 lg:py-32 bg-[#FAFAFA]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-20">
            <h6 className="text-[#bfa065] text-[11px] font-bold uppercase tracking-[0.35em] mb-4">How We Do It</h6>
            <h2 className="text-charcoal font-serif text-4xl lg:text-5xl">Work Process</h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-8">
            {process.map((p, i) => (
              <motion.div
                key={p.numb}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="relative text-center"
              >
                {i < process.length - 1 && (
                  <div className="hidden lg:flex items-center absolute top-[70px] left-[calc(50%+86px)] right-[calc(-50%+86px)]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#bfa065] shrink-0" />
                    <span className="flex-1 border-t-2 border-dashed border-[#bfa065]/70 ml-1" />
                  </div>
                )}
                <div className="relative w-36 h-36 mx-auto rounded-full overflow-hidden mb-8">
                  <Image src={p.image} alt={p.title} fill className="object-cover" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <span className="text-white font-display text-3xl drop-shadow-md">{p.numb}</span>
                  </div>
                </div>
                <h6 className="text-charcoal font-semibold text-base mb-3">{p.title}</h6>
                <p className="text-slate-400 text-sm leading-loose max-w-[220px] mx-auto">Nulla metus metus ullamcorper vel tincidunt sed euismod.</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="relative py-24 lg:py-32 bg-white overflow-hidden">
        <div className="hidden lg:block absolute right-0 top-10 bottom-0 w-[42%] bg-[#F6EFEA]" />
        <div className="relative max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-4">
              <h6 className="text-[#bfa065] text-xs font-bold uppercase tracking-[0.1em] mb-4">Some thoughts from Us</h6>
              <h2 className="text-charcoal font-bold text-3xl lg:text-4xl mb-6">Our Employees</h2>
              <p className="text-slate-400 leading-loose mb-8 text-sm">
                We feel proud for our expert team members beatae ipsum dolor sit amet, consectetur adipisicing elit mauris vitae consequat nibh, vitae interdum mi.
              </p>
              <div className="flex gap-3">
                <button
                  onClick={teamPrev}
                  aria-label="Previous employee"
                  className="w-14 h-10 bg-brand-red text-white hover:bg-charcoal hover:text-white flex items-center justify-center transition-all"
                >
                  <ArrowRight size={16} className="rotate-180" />
                </button>
                <button
                  onClick={teamNext}
                  aria-label="Next employee"
                  className="w-14 h-10 bg-brand-red text-white hover:bg-charcoal hover:text-white flex items-center justify-center transition-all"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
            <div className="lg:col-span-8">
              <div className="overflow-hidden">
                <motion.div
                  className="flex"
                  animate={{ x: `-${(teamIndex % team.length) * (100 / 3)}%` }}
                  transition={{ duration: 0.6, ease: 'easeInOut' }}
                >
                  {[...team, ...team.slice(0, 2)].map((m, i) => (
                    <div key={`${m.name}-${i}`} className="w-full sm:w-1/2 lg:w-1/3 shrink-0 px-3">
                      <div className="relative h-64 lg:h-72 overflow-hidden mb-5">
                        <Image src={m.img} alt={m.name} fill className="object-cover" />
                      </div>
                      <div className="text-center">
                        <h5 className="text-charcoal font-semibold text-base mb-1">{m.name}</h5>
                        <span className="text-slate-400 text-xs">{m.role}</span>
                      </div>
                    </div>
                  ))}
                </motion.div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-24 lg:py-32 relative overflow-hidden bg-[#121212] bg-cover bg-center bg-fixed"
        style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1920&q=80)' }}
      >
        <div className="absolute inset-0 bg-black/80" />
        <div className="relative z-10 max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-20">
            <h6 className="text-[#bfa065] text-[11px] font-bold uppercase tracking-[0.5em] mb-5">Testimonials</h6>
            <h2 className="text-white font-serif text-4xl lg:text-5xl">What People Says?</h2>
          </div>
          <div className="relative max-w-5xl mx-auto">
            <button
              onClick={tPrev}
              aria-label="Previous testimonials"
              className="hidden md:flex absolute left-0 -translate-x-1/2 top-[88px] w-10 h-8 bg-white items-center justify-center text-charcoal hover:bg-[#bfa065] hover:text-white transition-all z-10"
            >
              <ArrowRight size={14} className="rotate-180" />
            </button>
            <button
              onClick={tNext}
              aria-label="Next testimonials"
              className="hidden md:flex absolute right-0 translate-x-1/2 top-[88px] w-10 h-8 bg-white items-center justify-center text-[#bfa065] hover:bg-[#bfa065] hover:text-white transition-all z-10"
            >
              <ArrowRight size={14} />
            </button>
            <div className="grid md:grid-cols-2 gap-10">
              {[testimonials[tIndex % testimonials.length], testimonials[(tIndex + 1) % testimonials.length]].map((t, i) => (
                <motion.div
                  key={`${t.name}-${tIndex}`}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.1 }}
                >
                  <div className="relative px-8 py-10 lg:px-10 mb-12">
                    {/* top border with gap for quote marks */}
                    <span className="absolute top-0 left-0 h-px w-[62%] bg-white/60" />
                    <span className="absolute top-0 right-0 h-px w-[12%] bg-white/60" />
                    {/* side + bottom borders (bottom split for pointer notch) */}
                    <span className="absolute left-0 top-0 bottom-0 w-px bg-white/60" />
                    <span className="absolute right-0 top-0 bottom-0 w-px bg-white/60" />
                    <span className="absolute bottom-0 left-0 h-px w-[10%] bg-white/60" />
                    <span className="absolute bottom-0 right-0 h-px w-[78%] bg-white/60" />
                    {/* outlined double-quote marks straddling the top border */}
                    <svg
                      className="absolute -top-3 left-[66%]"
                      width="46"
                      height="28"
                      viewBox="0 0 46 28"
                      fill="none"
                      stroke="rgba(255,255,255,0.9)"
                      strokeWidth="1.3"
                    >
                      <circle cx="11" cy="18.5" r="8" />
                      <path d="M19 16.5 C19 7 14.5 2.5 7 1.5" />
                      <circle cx="35" cy="18.5" r="8" />
                      <path d="M43 16.5 C43 7 38.5 2.5 31 1.5" />
                    </svg>
                    {/* open pointer notch */}
                    <span className="absolute -bottom-[10px] left-[10%] w-5 h-5 rotate-45 border-b border-r border-white/60" />
                    <p className="text-white font-serif italic text-sm lg:text-base leading-loose">
                      &quot;I just love their design for all stunning details. You must know what can you do for a project before taking it, but with MRE, the sky is the limit.&quot;
                    </p>
                  </div>
                  <div className="flex items-center gap-4 pl-6">
                    <div className="relative w-12 h-12 rounded-full overflow-hidden">
                      <Image src={t.img} alt={t.name} fill className="object-cover" />
                    </div>
                    <div>
                      <h6 className="text-white text-sm font-bold mb-0.5">{t.name}</h6>
                      <span className="text-[#bfa065] text-xs">{t.role}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Blog */}
      <section className="py-24 lg:py-32 bg-[#F6EFEA]">
        <div className="max-w-6xl mx-auto px-6 sm:px-8 lg:px-12">
          <div className="text-center mb-16">
            <h6 className="text-[#bfa065] text-[11px] font-bold uppercase tracking-[0.35em] mb-4">Latest News</h6>
            <h2 className="text-charcoal font-serif text-4xl lg:text-5xl">Our Blogs</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 lg:gap-10">
            {[
              { title: 'In Good Taste: Mark Finlay Architects and Interiors', img: 'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=800&q=80' },
              { title: 'Five Things You Should Know About Modern Furniture.', img: 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=800&q=80' },
            ].map((b, i) => (
              <motion.div
                key={b.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.1 }}
                className="group"
              >
                <div className="relative h-72 lg:h-80 overflow-hidden">
                  <Image src={b.img} alt={b.title} fill className="object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="relative z-10 bg-white mx-6 lg:mx-10 -mt-16 px-8 py-10 text-center">
                  <div className="text-slate-400 text-[10px] font-semibold uppercase tracking-[0.25em] mb-4">
                    Alex Smith <span className="mx-2 text-slate-300">·</span> Aug 06 2019
                  </div>
                  <h5 className="text-charcoal font-serif text-xl lg:text-2xl leading-snug mb-6 group-hover:text-[#bfa065] transition-colors">{b.title}</h5>
                  <Link href="/blog" className="inline-block text-[#bfa065] text-[10px] font-semibold uppercase tracking-[0.25em] border-b border-[#bfa065] pb-1 hover:text-charcoal hover:border-charcoal transition-colors">
                    Read More
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
