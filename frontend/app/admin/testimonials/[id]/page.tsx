'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { adminApi } from '@/lib/api';

const empty = { name: '', company: '', position: '', content: '', image: '', rating: 5, published: false };

export default function TestimonialForm() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      adminApi.getTestimonials().then((list: any[]) => {
        const item = list.find((p: any) => p.id === Number(params.id));
        if (item) setForm({ ...empty, ...item });
      });
    }
  }, [isNew, params.id]);

  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      if (isNew) await adminApi.createTestimonial(form);
      else await adminApi.updateTestimonial(Number(params.id), form);
      router.push('/admin/testimonials');
    } catch { alert('Save failed.'); } finally { setSaving(false); }
  };

  const inp = "w-full bg-white border border-slate-200 text-charcoal px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none transition-colors";
  const lbl = "text-slate-600 text-sm block mb-1.5";

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-slate-500 hover:text-charcoal"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-black font-display text-charcoal">{isNew ? 'Add Testimonial' : 'Edit Testimonial'}</h2>
      </div>
      <Card className="bg-white border-slate-200">
      <CardContent className="p-8 space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div><label className={lbl}>Client Name *</label><Input required value={form.name} onChange={e => set('name', e.target.value)} className={inp} /></div>
          <div><label className={lbl}>Company</label><Input value={form.company} onChange={e => set('company', e.target.value)} className={inp} /></div>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          <div><label className={lbl}>Role / Title</label><Input value={form.position ?? ''} onChange={e => set('position', e.target.value)} className={inp} /></div>
          <div>
            <label className={lbl}>Rating (1-5)</label>
            <select value={form.rating} onChange={e => set('rating', Number(e.target.value))} className={inp}>
              {[5, 4, 3, 2, 1].map(r => <option key={r} value={r}>{r} stars</option>)}
            </select>
          </div>
        </div>
        <div><label className={lbl}>Photo URL</label><Input value={form.image} onChange={e => set('image', e.target.value)} className={inp} /></div>
        <div><label className={lbl}>Testimonial Content *</label><textarea required rows={5} value={form.content} onChange={e => set('content', e.target.value)} className={inp + ' resize-none'} /></div>
        <label className="flex items-center gap-2 text-slate-600 text-sm cursor-pointer">
          <input type="checkbox" checked={form.published} onChange={e => set('published', e.target.checked)} className="accent-brand-red w-4 h-4" /> Published
        </label>
        <div className="flex gap-4 pt-2">
          <Button type="submit" disabled={saving} className="btn-primary">
            <Save size={16} />{saving ? 'Saving...' : 'Save Testimonial'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
        </div>
      </form>
      </CardContent>
      </Card>
    </div>
  );
}
