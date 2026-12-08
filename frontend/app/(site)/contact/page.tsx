'use client';
import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { submitContact } from '@/lib/api';
import PageHero from '@/components/site/page/PageHero';
import Reveal from '@/components/motion/Reveal';
import { useContent } from '@/lib/siteContent';

type Line = { text: string; href?: string };

const TOPICS = ['New build', 'Architectural design', 'Interior design', 'Renovation', 'Civil engineering', 'Real estate advice', 'Something else'];

const field =
  'peer w-full rounded-xl border border-black/10 bg-[#FAF8F5] px-5 pb-3 pt-7 text-[16px] text-[#111] outline-none transition-colors placeholder:text-transparent focus:border-[#111] focus:bg-white';
const label =
  'pointer-events-none absolute left-5 top-2.5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#888] transition-all peer-placeholder-shown:top-[1.15rem] peer-placeholder-shown:text-[15px] peer-placeholder-shown:normal-case peer-placeholder-shown:tracking-normal peer-focus:top-2.5 peer-focus:text-[12px] peer-focus:uppercase peer-focus:tracking-[0.14em]';

export default function ContactPage() {
  const c = useContent();
  const tel = (n: string): Line => ({ text: n, href: `tel:${n.replace(/[^+\d]/g, '')}` });
  const mail = (e: string): Line => ({ text: e, href: `mailto:${e}` });
  const details: { Icon: typeof Phone; title: string; lines: Line[] }[] = [
    { Icon: Phone, title: 'Call us', lines: [c.text('contact_phone'), c.text('contact_phone_2')].filter(Boolean).map(tel) },
    { Icon: Mail, title: 'Email us', lines: [c.text('contact_email'), c.text('contact_email_2')].filter(Boolean).map(mail) },
    { Icon: MapPin, title: 'Visit us', lines: c.lines('contact_address').map((t) => ({ text: t })) },
    { Icon: Clock, title: 'Opening hours', lines: c.lines('opening_hours').map((t) => ({ text: t })) },
  ].filter((d) => d.lines.length > 0);
  const empty = { name: '', email: '', phone: '', subject: TOPICS[0], message: '' };
  const [form, setForm] = useState(empty);
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    try {
      await submitContact({ ...form, phone: form.phone || undefined, subject: `Enquiry: ${form.subject}` });
      setSuccess(true);
      setForm(empty);
    } catch {
      setError('Sorry, your message could not be sent. Please try again, or call us on ' + c.text('contact_phone') + '.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <PageHero
        eyebrow="Contact"
        lines={["Let's build", 'something *great*']}
        intro="Tell us about your project, big or small. We'll get back to you within one working day with next steps."
      />

      <section className="bg-[#FAF8F5] pb-24 lg:pb-32">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 sm:px-8 lg:grid-cols-[1fr_1.25fr] lg:gap-20 lg:px-12">
          {/* details */}
          <div className="grid content-start gap-px overflow-hidden rounded-2xl border border-black/10 bg-black/10 sm:grid-cols-2 lg:grid-cols-1">
            {details.map(({ Icon, title, lines }, i) => (
              <Reveal key={title} delay={i * 0.06} y={20} className="h-full">
                <div className="flex h-full gap-5 bg-[#FAF8F5] p-7">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brand-red/10 text-brand-red"><Icon size={20} strokeWidth={1.75} /></span>
                  <div>
                    <h2 className="text-[13px] font-semibold uppercase tracking-[0.2em] !text-[#888]">{title}</h2>
                    {lines.map((l) =>
                      l.href ? (
                        <a key={l.text} href={l.href} className="mt-1.5 block font-display text-xl font-medium tracking-[-0.02em] text-[#111] transition-colors hover:text-brand-red">{l.text}</a>
                      ) : (
                        <p key={l.text} className="mt-1.5 font-display text-xl font-medium tracking-[-0.02em] text-[#111]">{l.text}</p>
                      ),
                    )}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          {/* form */}
          <Reveal delay={0.1}>
            <div className="rounded-2xl bg-white p-7 shadow-[0_30px_80px_-40px_rgba(0,0,0,0.25)] sm:p-10">
              <AnimatePresence mode="wait">
                {success ? (
                  <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} className="py-16 text-center">
                    <CheckCircle2 size={64} className="mx-auto text-brand-red" strokeWidth={1.5} />
                    <h2 className="mt-6 font-display text-3xl font-semibold tracking-[-0.03em] !text-[#111]">Message sent</h2>
                    <p className="mx-auto mt-3 max-w-sm text-[17px] text-[#555]">Thank you for reaching out. A member of our team will be in touch within one working day.</p>
                    <button type="button" onClick={() => setSuccess(false)} className="mt-8 text-[15px] font-semibold text-brand-red hover:text-[#111]">Send another message</button>
                  </motion.div>
                ) : (
                  <motion.form key="form" onSubmit={handleSubmit} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="space-y-5">
                    <div>
                      <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] !text-[#111]">Send us a message</h2>
                      <p className="mt-2 text-[16px] text-[#666]">What can we help you with?</p>
                    </div>
                    <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Project type">
                      {TOPICS.map((t) => (
                        <button
                          key={t}
                          type="button"
                          role="radio"
                          aria-checked={form.subject === t}
                          onClick={() => setForm({ ...form, subject: t })}
                          className={`rounded-full border px-4 py-2 text-[14px] font-medium transition-colors ${form.subject === t ? 'border-[#111] bg-[#111] text-white' : 'border-black/15 text-[#333] hover:border-[#111]'}`}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                    <div className="grid gap-5 sm:grid-cols-2">
                      <div className="relative">
                        <input id="c-name" required maxLength={100} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder="Full name" className={field} />
                        <label htmlFor="c-name" className={label}>Full name</label>
                      </div>
                      <div className="relative">
                        <input id="c-phone" type="tel" maxLength={20} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="Phone (optional)" className={field} />
                        <label htmlFor="c-phone" className={label}>Phone (optional)</label>
                      </div>
                    </div>
                    <div className="relative">
                      <input id="c-email" required type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} placeholder="Email address" className={field} />
                      <label htmlFor="c-email" className={label}>Email address</label>
                    </div>
                    <div className="relative">
                      <textarea id="c-msg" required rows={6} maxLength={2000} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Tell us about your project" className={`${field} resize-none`} />
                      <label htmlFor="c-msg" className={label}>Tell us about your project</label>
                    </div>
                    {error && <p className="text-[15px] text-brand-red">{error}</p>}
                    <button type="submit" disabled={loading} className="group inline-flex w-full items-center justify-center gap-3 rounded-full bg-brand-red px-8 py-4 text-[15px] font-semibold text-white transition-colors hover:bg-[#111] disabled:opacity-60 sm:w-auto">
                      {loading ? 'Sending…' : 'Send message'} <ArrowRight size={17} className="transition-transform duration-300 group-hover:translate-x-1" />
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>
        </div>

        <div className="mx-auto mt-20 max-w-[1600px] px-3 sm:px-5">
          <div className="h-[420px] overflow-hidden rounded-2xl lg:h-[520px]">
            <iframe
              title="MRE Construction location"
              src="https://www.google.com/maps?q=Community%2018%2C%20Accra%2C%20Ghana&output=embed"
              className="h-full w-full border-0 grayscale-[0.4]"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>
        </div>
      </section>
    </>
  );
}
