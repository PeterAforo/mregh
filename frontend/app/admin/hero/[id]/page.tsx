'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { adminApi } from '@/lib/api';

/* A 360° hero scene. Stored as a Hero Slide with ctaLink = '360' so the
   homepage knows it is a panorama (older flat slides are ignored). */
const empty = { title: '', subtitle: '', description: '', image: '', order: 0, published: true };

export default function HeroSceneForm() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [form, setForm] = useState<any>(empty);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isNew) {
      adminApi.getHeroSlides().then((list: any[]) => {
        const item = list.find((p: any) => p.id === Number(params.id));
        if (item) setForm({ title: item.title ?? '', subtitle: item.subtitle ?? '', description: item.description ?? '', image: item.image ?? '', order: item.order ?? 0, published: item.published ?? true });
      });
    }
  }, [isNew, params.id]);

  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const upload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try { const res = await adminApi.uploadFile(file); set('image', res.url || res.path || ''); }
    catch { alert('Upload failed. Panoramas are large: put the file in the website folder public/panoramas and type its path instead.'); }
    finally { setUploading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    const payload = { ...form, order: Number(form.order) || 0, ctaLink: '360', ctaText: '' };
    try {
      if (isNew) await adminApi.createHeroSlide(payload);
      else await adminApi.updateHeroSlide(Number(params.id), payload);
      router.push('/admin/hero');
    } catch { alert('Save failed. If you uploaded the panorama, it may be too large: put it in public/panoramas and type its path, e.g. /panoramas/villa.jpg'); } finally { setSaving(false); }
  };

  const inp = 'w-full bg-white border border-slate-200 text-charcoal px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none transition-colors';
  const lbl = 'text-slate-600 text-sm block mb-1.5';
  const hint = 'text-xs text-slate-400 mt-1';

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-slate-500 hover:text-charcoal"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-black font-display text-charcoal">{isNew ? 'Add 360° Scene' : 'Edit 360° Scene'}</h2>
      </div>
      <Card className="bg-white border-slate-200">
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div><label className={lbl}>Scene name *</label><Input required value={form.title} onChange={(e) => set('title', e.target.value)} className={inp} placeholder="e.g. East Legon Villa, living room" /></div>
              <div><label className={lbl}>Short label</label><Input value={form.subtitle} onChange={(e) => set('subtitle', e.target.value)} className={inp} placeholder="e.g. Interior" /><p className={hint}>Shown on the scene buttons.</p></div>
            </div>
            <div><label className={lbl}>Description</label><textarea rows={3} value={form.description} onChange={(e) => set('description', e.target.value)} className={inp + ' resize-none'} placeholder="One sentence about this space" /></div>
            <div>
              <label className={lbl}>360° panorama image *</label>
              <Input required value={form.image} onChange={(e) => set('image', e.target.value)} className={inp} placeholder="/panoramas/villa.jpg or https://…" />
              <div className="mt-2 flex flex-wrap items-center gap-3">
                <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:border-brand-red hover:text-brand-red">
                  <Upload size={14} /> {uploading ? 'Uploading…' : 'Upload (small files only)'}
                  <input type="file" accept="image/jpeg,image/webp" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
                </label>
              </div>
              <p className={hint}>
                Use a full 360° photo in &quot;equirectangular&quot; format (twice as wide as it is tall, e.g. 6000×3000), from a 360° camera such as an Insta360 or a phone&apos;s 360/photo-sphere mode. Ordinary photos will look stretched.
                Big files are best copied into the website folder <code>frontend/public/panoramas</code> and entered as <code>/panoramas/name.jpg</code>.
              </p>
              {form.image && <img src={form.image} alt="" className="mt-3 h-28 w-56 rounded-md border border-slate-200 object-cover" />}
            </div>
            <div><label className={lbl}>Order in the tour</label><Input type="number" value={form.order} onChange={(e) => set('order', e.target.value)} className={inp + ' max-w-[140px]'} /></div>
            <label className="flex items-center gap-2 text-slate-600 text-sm cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} className="accent-brand-red w-4 h-4" /> Show on website
            </label>
            <p className="rounded-md bg-slate-50 p-4 text-xs text-slate-500">Once at least one scene is published here, the homepage tour uses your scenes instead of the built-in stock panoramas. Markers linking each scene to the next are added automatically.</p>
            <div className="flex gap-4 pt-2">
              <Button type="submit" disabled={saving} className="btn-primary"><Save size={16} />{saving ? 'Saving...' : 'Save Scene'}</Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
