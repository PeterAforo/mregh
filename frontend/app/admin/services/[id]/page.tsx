'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { adminApi } from '@/lib/api';

const empty = { title: '', slug: '', description: '', icon: '', image: '', features: '', order: 0, published: false };

export default function ServiceForm() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [form, setForm] = useState(empty);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (!isNew) {
      adminApi.getServices().then((list: any[]) => {
        const item = list.find((p: any) => p.id === Number(params.id));
        if (item) setForm({ ...empty, ...item, features: Array.isArray(item.features) ? item.features.join(', ') : item.features || '' });
      });
    }
  }, [isNew, params.id]);

  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    try {
      const payload = { ...form, features: form.features ? form.features.split(',').map((s: string) => s.trim()) : [] };
      if (isNew) await adminApi.createService(payload);
      else await adminApi.updateService(Number(params.id), payload);
      router.push('/admin/services');
    } catch { alert('Save failed.'); } finally { setSaving(false); }
  };

  const inp = "w-full bg-white border border-slate-200 text-charcoal px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none transition-colors";
  const lbl = "text-slate-600 text-sm block mb-1.5";

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-slate-500 hover:text-charcoal"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-black font-display text-charcoal">{isNew ? 'Add Service' : 'Edit Service'}</h2>
      </div>
      <Card className="bg-white border-slate-200">
      <CardContent className="p-8 space-y-6">
      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid sm:grid-cols-2 gap-6">
          <div><label className={lbl}>Title *</label><Input required value={form.title} onChange={e => set('title', e.target.value)} className={inp} /></div>
          <div><label className={lbl}>Slug</label><Input value={form.slug} onChange={e => set('slug', e.target.value)} className={inp} placeholder="auto-generated" /></div>
        </div>
        <div className="grid sm:grid-cols-2 gap-6">
          <div><label className={lbl}>Icon (lucide name)</label><Input value={form.icon} onChange={e => set('icon', e.target.value)} className={inp} /></div>
          <div><label className={lbl}>Display Order</label><Input type="number" value={form.order} onChange={e => set('order', Number(e.target.value))} className={inp} /></div>
        </div>
        <div><label className={lbl}>Image URL</label><Input value={form.image} onChange={e => set('image', e.target.value)} className={inp} /></div>
        <div><label className={lbl}>Description</label><textarea rows={5} value={form.description} onChange={e => set('description', e.target.value)} className={inp + ' resize-none'} /></div>
        <div><label className={lbl}>Features (comma-separated)</label><Input value={form.features} onChange={e => set('features', e.target.value)} className={inp} /></div>
        <label className="flex items-center gap-2 text-slate-600 text-sm cursor-pointer">
          <input type="checkbox" checked={form.published} onChange={e => set('published', e.target.checked)} className="accent-brand-red w-4 h-4" /> Published
        </label>
        <div className="flex gap-4 pt-2">
          <Button type="submit" disabled={saving} className="btn-primary">
            <Save size={16} />{saving ? 'Saving...' : 'Save Service'}
          </Button>
          <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
        </div>
      </form>
      </CardContent>
      </Card>
    </div>
  );
}
