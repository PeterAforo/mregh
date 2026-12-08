'use client';
import { createContext, useContext, useEffect, useState } from 'react';

/* ------------------------------------------------------------------
   Editable site content, stored as Settings in the CMS (/admin/settings).
   Every field has a default (the current wording), so the site looks
   right even before anything is saved. Typing a single "-" in the admin
   clears a field (e.g. to hide a social link).
   List fields: one item per line, "Title | description".
   ------------------------------------------------------------------ */

export type FieldType = 'text' | 'textarea' | 'list' | 'url' | 'email' | 'number';
export type Field = { key: string; label: string; type: FieldType; help?: string; value: string };
export type Group = { id: string; label: string; description: string; fields: Field[] };

export const CONTENT_GROUPS: Group[] = [
  {
    id: 'contact',
    label: 'Contact details',
    description: 'Shown in the footer, the menu bar and the Contact page.',
    fields: [
      { key: 'contact_phone', label: 'Main phone', type: 'text', value: '+233 502 210 601' },
      { key: 'contact_phone_2', label: 'Second phone', type: 'text', value: '+233 249 116 439' },
      { key: 'contact_email', label: 'Main email', type: 'email', value: 'info@mregh.com' },
      { key: 'contact_email_2', label: 'Second email', type: 'text', value: 'contact@mregh.com' },
      { key: 'contact_address', label: 'Address', type: 'textarea', help: 'One line per row.', value: 'D75 Salamanda Close, Comm 18\nAccra, Ghana' },
      { key: 'opening_hours', label: 'Opening hours', type: 'textarea', help: 'One line per row.', value: 'Mon–Fri 8:00 AM – 6:00 PM\nSat 9:00 AM – 2:00 PM' },
    ],
  },
  {
    id: 'social',
    label: 'Social media',
    description: 'Footer icons. Leave empty (or type -) to hide an icon.',
    fields: [
      { key: 'facebook_url', label: 'Facebook URL', type: 'url', value: '' },
      { key: 'instagram_url', label: 'Instagram URL', type: 'url', value: '' },
      { key: 'linkedin_url', label: 'LinkedIn URL', type: 'url', value: '' },
      { key: 'twitter_url', label: 'X / Twitter URL', type: 'url', value: '' },
    ],
  },
  {
    id: 'stats',
    label: 'Key numbers',
    description: 'The counters on the homepage hero, About page and Who We Are section.',
    fields: [
      { key: 'stat_projects', label: 'Projects completed', type: 'number', value: '150' },
      { key: 'stat_years', label: 'Years of experience', type: 'number', value: '15' },
      { key: 'stat_clients', label: 'Happy clients', type: 'number', value: '500' },
      { key: 'stat_team', label: 'Team members', type: 'number', value: '50' },
      { key: 'founded_year', label: 'Year founded', type: 'number', value: '2009' },
    ],
  },
  {
    id: 'hero',
    label: 'Homepage hero',
    description: 'Text over the 360° tour. The 360° scenes themselves are managed under "360° Hero Scenes".',
    fields: [
      { key: 'hero_tagline', label: 'Small label above the headline', type: 'text', value: 'Building Creative Communities' },
      { key: 'hero_title_1', label: 'Headline, first line', type: 'text', value: 'Building' },
      { key: 'hero_title_2', label: 'Headline, second line', type: 'text', help: 'Wrap a word in *stars* to show it in the red italic accent font.', value: "Ghana's *future*" },
      { key: 'hero_intro', label: 'Intro paragraph', type: 'textarea', value: 'World-class architecture, construction and engineering across Ghana. Look around: drag the scene to explore in 360°.' },
    ],
  },
  {
    id: 'about',
    label: 'Who we are / About',
    description: 'The Who We Are section on the homepage and the About page.',
    fields: [
      { key: 'about_intro', label: 'Main paragraph', type: 'textarea', value: 'Founded in 2009 in Accra, MRE Construction is a multidisciplinary team of architects, engineers, interior designers and project managers delivering homes, workplaces and infrastructure across Ghana.' },
      { key: 'about_more', label: 'Second paragraph', type: 'textarea', value: 'Because design, construction and interiors happen under one roof, our clients deal with one accountable partner, and every decision is made with the finished building in mind.' },
      { key: 'manifesto', label: 'Statement (lights up word by word)', type: 'textarea', value: 'We believe great buildings do more than stand. They shape how people live, work and come together. That is why every MRE project is designed, engineered and finished by one accountable team.' },
      { key: 'story_title', label: 'Our story: title', type: 'text', value: 'Founded in Accra in 2009' },
      { key: 'story_text', label: 'Our story: text', type: 'textarea', value: 'MRE Construction began in 2009 with a simple idea: bring architects, engineers, interior designers and project managers together under one roof, so clients get one partner from first sketch to final handover. More than 150 projects later, that idea still shapes everything we do.' },
      { key: 'mission_title', label: 'Mission: title', type: 'text', value: 'Build with integrity, deliver with pride' },
      { key: 'mission_text', label: 'Mission: text', type: 'textarea', value: 'To design and build spaces of lasting quality for Ghanaian families, businesses and communities, delivered safely, on time and on budget, with complete transparency at every stage.' },
      { key: 'vision_title', label: 'Vision: title', type: 'text', value: 'Building creative communities' },
      { key: 'vision_text', label: 'Vision: text', type: 'textarea', value: "To be West Africa's most trusted design-and-build partner, known for architecture that is beautiful, sustainable and made to serve the people who use it." },
      { key: 'values_title', label: 'Values: title', type: 'text', value: 'What we stand for' },
      { key: 'values_text', label: 'Values: text', type: 'textarea', value: 'Quality without shortcuts. Honest pricing and clear communication. Safety on every site. Respect for our clients, our people and the environment we build in.' },
      { key: 'disciplines', label: 'Disciplines ("Four disciplines, one roof")', type: 'list', help: 'One per line: Title | description (up to 4).', value: 'Architects | Concept, planning approvals and detailed design that balance beauty with buildability.\nEngineers | Structural and civil engineering for safe, durable buildings and infrastructure.\nInterior designers | Interiors, bespoke furniture and joinery that complete the space.\nProject managers | One point of contact keeping cost, quality and programme on track.' },
    ],
  },
  {
    id: 'home',
    label: 'Homepage sections',
    description: 'Sectors list, Why MRE, and the How We Work steps (also used on About and Services).',
    fields: [
      { key: 'banner_title', label: 'Big image banner text', type: 'text', value: 'Designed with vision. Built to last.' },
      { key: 'sectors', label: 'What we build (sectors)', type: 'list', help: 'One per line: Name | short tags. Up to 5; photos and links follow the order.', value: 'Residential | Villas · Estates · Apartments\nCommercial | Offices · Hotels · Retail\nInfrastructure | Roads · Bridges · Drainage\nInteriors | Interior design · Joinery · Furniture\nSteel & Fabrication | Structures · Canopies · Gates' },
      { key: 'why_intro', label: 'Why MRE: intro', type: 'textarea', value: '15+ years and 150+ completed projects have taught us what clients value most: certainty.' },
      { key: 'why_items', label: 'Why MRE: points', type: 'list', help: 'One per line: Title | description (up to 4).', value: 'ISO-certified processes | Documented quality control on every stage of every build.\nAward-winning designs | Architecture and interiors that are as functional as they are beautiful.\nEnd-to-end management | One team from first sketch to handover, delivered on time and on budget.\nWarranty-backed | Post-completion support and warranty on the work we deliver.' },
      { key: 'process_intro', label: 'How we work: intro', type: 'textarea', value: 'One team manages your project end to end, so you always know what happens next.' },
      { key: 'process_steps', label: 'How we work: steps', type: 'list', help: 'One per line: Title | description.', value: 'Consultation | We listen to your goals, assess the site and agree on scope, budget and timeline.\nDesign & Planning | Architects and engineers turn the brief into drawings, 3D visuals and approved permits.\nConstruction | Our site teams build to spec with strict quality, safety and progress reporting.\nHandover & Support | We hand over a finished, inspected building, backed by post-completion support and warranty.' },
    ],
  },
];

export const DEFAULTS: Record<string, string> = Object.fromEntries(CONTENT_GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.value])));

const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3001/api';
const Ctx = createContext<Record<string, string>>(DEFAULTS);

export function SiteContentProvider({ children }: { children: React.ReactNode }) {
  const [values, setValues] = useState<Record<string, string>>(DEFAULTS);
  useEffect(() => {
    let cancelled = false;
    Promise.all(
      CONTENT_GROUPS.map((g) =>
        fetch(`${API_BASE}/settings/group/${g.id}`)
          .then((r) => (r.ok ? r.json() : []))
          .catch(() => []),
      ),
    ).then((groups) => {
      if (cancelled) return;
      const saved: Record<string, string> = {};
      for (const list of groups) if (Array.isArray(list)) for (const s of list) if (s?.key in DEFAULTS && typeof s.value === 'string') saved[s.key] = s.value;
      if (Object.keys(saved).length) setValues({ ...DEFAULTS, ...saved });
    });
    return () => {
      cancelled = true;
    };
  }, []);
  return <Ctx.Provider value={values}>{children}</Ctx.Provider>;
}

/** Read editable content: text(key), num(key), lines(key), pairs(key). */
export function useContent() {
  const v = useContext(Ctx);
  const text = (key: string) => {
    const s = (v[key] ?? DEFAULTS[key] ?? '').trim();
    return s === '-' ? '' : s;
  };
  const num = (key: string) => {
    const n = parseInt(text(key).replace(/[^\d]/g, ''), 10);
    return Number.isFinite(n) ? n : parseInt(DEFAULTS[key] ?? '0', 10);
  };
  const lines = (key: string) => text(key).split('\n').map((l) => l.trim()).filter(Boolean);
  const pairs = (key: string) =>
    lines(key).map((l) => {
      const [a, ...rest] = l.split('|');
      return { title: a.trim(), text: rest.join('|').trim() };
    });
  return { text, num, lines, pairs };
}
