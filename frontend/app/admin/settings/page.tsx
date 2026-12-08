'use client';
import { useEffect, useMemo, useState } from 'react';
import { Check, Loader2, Save } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { adminApi } from '@/lib/api';
import { CONTENT_GROUPS, type Group } from '@/lib/siteContent';

/* Website content & settings. Each field is saved as a Setting (key/value) and
   read by the public site. Empty fields keep the built-in wording; type a
   single "-" to deliberately leave a field blank (e.g. hide a social icon). */
const EXTRA_GROUPS: Group[] = [
  {
    id: 'seo',
    label: 'Search engines',
    description: 'Used for Google and link previews.',
    fields: [
      { key: 'meta_description', label: 'Site description', type: 'textarea', value: "MRE Construction: architecture, construction, engineering and interiors across Ghana since 2009." },
      { key: 'google_analytics', label: 'Google Analytics ID', type: 'text', value: '' },
    ],
  },
];
const GROUPS = [...CONTENT_GROUPS, ...EXTRA_GROUPS];

export default function AdminSettings() {
  const defaults = useMemo(() => Object.fromEntries(GROUPS.flatMap((g) => g.fields.map((f) => [f.key, f.value]))), []);
  const [values, setValues] = useState<Record<string, string>>(defaults);
  const [active, setActive] = useState(GROUPS[0].id);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    adminApi
      .getSettings()
      .then((data: any[]) => {
        if (!Array.isArray(data)) return;
        const found: Record<string, string> = {};
        for (const d of data) if (d.key in defaults && typeof d.value === 'string') found[d.key] = d.value;
        setValues((v) => ({ ...v, ...found }));
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [defaults]);

  const handleSave = async () => {
    setSaving(true);
    try {
      // the server rejects empty values, so blank fields are skipped (the site then uses its default)
      const payload = GROUPS.flatMap((g) => g.fields.map((f) => ({ key: f.key, value: (values[f.key] ?? '').trim(), group: g.id, type: f.type }))).filter((s) => s.value !== '');
      await adminApi.saveSettings(payload);
      setSaved(true);
      setTimeout(() => setSaved(false), 2500);
    } catch {
      alert('Save failed. Please check you are still logged in and try again.');
    } finally {
      setSaving(false);
    }
  };

  const inp = 'w-full bg-white border border-slate-200 text-charcoal px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none transition-colors rounded-md';
  const group = GROUPS.find((g) => g.id === active)!;

  if (loading) return <div className="flex items-center justify-center py-16"><Loader2 size={32} className="text-brand-red animate-spin" /></div>;

  return (
    <div className="max-w-5xl">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-black font-display text-charcoal">Website content &amp; settings</h2>
          <p className="mt-1 text-sm text-slate-500">Changes appear on the website as soon as you save. Leave a field empty to use the original wording.</p>
        </div>
        <Button onClick={handleSave} disabled={saving} className="btn-primary">
          {saved ? <Check size={16} /> : <Save size={16} />}
          {saving ? 'Saving...' : saved ? 'Saved' : 'Save all changes'}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-x-auto lg:flex-col">
          {GROUPS.map((g) => (
            <button
              key={g.id}
              type="button"
              onClick={() => setActive(g.id)}
              className={`whitespace-nowrap rounded-md px-4 py-2.5 text-left text-sm font-medium transition-colors ${active === g.id ? 'bg-brand-red text-white' : 'bg-white text-slate-600 border border-slate-200 hover:border-brand-red hover:text-brand-red'}`}
            >
              {g.label}
            </button>
          ))}
        </nav>

        <Card className="bg-white border-slate-200 p-6 lg:p-8">
          <h3 className="text-charcoal font-bold text-base">{group.label}</h3>
          <p className="mt-1 mb-6 border-b border-slate-200 pb-4 text-sm text-slate-500">{group.description}</p>
          <div className="space-y-6">
            {group.fields.map((f) => {
              const long = f.type === 'textarea' || f.type === 'list';
              const rows = f.type === 'list' ? Math.max(4, (values[f.key] ?? '').split('\n').length + 1) : 3;
              return (
                <div key={f.key}>
                  <label htmlFor={f.key} className="mb-1.5 block text-sm text-slate-700">{f.label}</label>
                  {long ? (
                    <textarea id={f.key} rows={rows} value={values[f.key] ?? ''} onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))} placeholder={f.value} className={inp + ' resize-y'} />
                  ) : (
                    <input
                      id={f.key}
                      type={f.type === 'number' ? 'number' : f.type === 'email' ? 'email' : f.type === 'url' ? 'url' : 'text'}
                      value={values[f.key] ?? ''}
                      onChange={(e) => setValues((v) => ({ ...v, [f.key]: e.target.value }))}
                      placeholder={f.value}
                      className={inp}
                    />
                  )}
                  {f.help && <p className="mt-1 text-xs text-slate-400">{f.help}</p>}
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </div>
  );
}
