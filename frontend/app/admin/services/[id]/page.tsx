'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { adminApi } from '@/lib/api';
import { parseServiceContent, serializeServiceContent } from '@/lib/serviceContent';
import { SERVICE_DEFAULTS } from '@/lib/serviceDefaults';

type Form = {
  title: string; description: string; icon: string; image: string; order: number; published: boolean;
  tagline: string; features: string; process: string; slug?: string;
};
const empty: Form = { title: '', description: '', icon: '', image: '', order: 0, published: true, tagline: '', features: '', process: '' };

export default function ServiceForm() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [form, setForm] = useState<Form>(empty);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (isNew) return;
    adminApi.getServices().then((list: any[]) => {
      const item = list.find((p: any) => p.id === Number(params.id));
      if (!item) return;
      // show the wording the website currently uses, so it can be edited directly
      const saved = parseServiceContent(item.content);
      const def = SERVICE_DEFAULTS[item.slug];
      setForm({
        title: item.title ?? '', description: item.description ?? '', icon: item.icon ?? '', image: item.image ?? '',
        order: item.order ?? 0, published: item.published ?? true, slug: item.slug,
        tagline: saved?.tagline || def?.tagline || '',
        features: (saved?.features.length ? saved.features : def?.features ?? []).join('\n'),
        process: (saved?.process.length ? saved.process : def?.process ?? []).join('\n'),
      });
    });
  }, [isNew, params.id]);

  const set = (k: keyof Form, v: any) => setForm((f) => ({ ...f, [k]: v }));

  const upload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try { const res = await adminApi.uploadFile(file); set('image', res.url || res.path || ''); }
    catch { alert('Upload failed.'); } finally { setUploading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      // send only fields the database knows about
      const payload = {
        title: form.title, description: form.description, icon: form.icon || undefined, image: form.image || undefined,
        order: Number(form.order) || 0, published: form.published,
        content: serializeServiceContent({ tagline: form.tagline, features: form.features.split('\n'), process: form.process.split('\n') }),
      };
      if (isNew) await adminApi.createService(payload);
      else await adminApi.updateService(Number(params.id), payload);
      router.push('/admin/services');
    } catch { alert('Save failed. If you uploaded a large photo, try a smaller one (under 1 MB) or paste an image URL.'); } finally { setSaving(false); }
  };

  const inp = 'w-full bg-white border border-slate-200 text-charcoal px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none transition-colors';
  const lbl = 'text-slate-600 text-sm block mb-1.5';
  const hint = 'text-xs text-slate-400 mt-1';

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-slate-500 hover:text-charcoal"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-black font-display text-charcoal">{isNew ? 'Add Service' : 'Edit Service'}</h2>
      </div>
      <Card className="bg-white border-slate-200">
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-[1fr_140px] gap-6">
              <div>
                <label className={lbl}>Title *</label>
                <Input required value={form.title} onChange={(e) => set('title', e.target.value)} className={inp} />
                {form.slug && <p className={hint}>Page address: /services/{form.slug}. Changing the title changes the address.</p>}
              </div>
              <div><label className={lbl}>Display order</label><Input type="number" value={form.order} onChange={(e) => set('order', e.target.value)} className={inp} /></div>
            </div>
            <div><label className={lbl}>Tagline</label><Input value={form.tagline} onChange={(e) => set('tagline', e.target.value)} className={inp} placeholder="One short sentence shown under the title" /></div>
            <div><label className={lbl}>Description *</label><textarea required rows={5} value={form.description} onChange={(e) => set('description', e.target.value)} className={inp + ' resize-none'} /></div>
            <div>
              <label className={lbl}>Photo</label>
              <div className="flex items-start gap-4">
                <div className="h-20 w-28 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-50">{form.image && <img src={form.image} alt="" className="h-full w-full object-cover" />}</div>
                <div className="flex-1 space-y-2">
                  <Input value={form.image} onChange={(e) => set('image', e.target.value)} placeholder="Image URL, or upload" className={inp} />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:border-brand-red hover:text-brand-red">
                    <Upload size={14} /> {uploading ? 'Uploading…' : 'Upload photo'}
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
                  </label>
                </div>
              </div>
            </div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div>
                <label className={lbl}>What&apos;s included</label>
                <textarea rows={8} value={form.features} onChange={(e) => set('features', e.target.value)} className={inp + ' resize-y'} />
                <p className={hint}>One item per line.</p>
              </div>
              <div>
                <label className={lbl}>How we deliver it (steps)</label>
                <textarea rows={8} value={form.process} onChange={(e) => set('process', e.target.value)} className={inp + ' resize-y'} />
                <p className={hint}>One step per line, in order.</p>
              </div>
            </div>
            <label className="flex items-center gap-2 text-slate-600 text-sm cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} className="accent-brand-red w-4 h-4" /> Show on website
            </label>
            <div className="flex gap-4 pt-2">
              <Button type="submit" disabled={saving} className="btn-primary"><Save size={16} />{saving ? 'Saving...' : 'Save Service'}</Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
