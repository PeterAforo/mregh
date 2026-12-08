'use client';
import { useEffect, useState } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { ArrowLeft, Save, Upload } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { adminApi } from '@/lib/api';

const empty = { name: '', position: '', bio: '', image: '', linkedin: '', order: 0, published: true };
const FIELDS = Object.keys(empty);

export default function TeamMemberForm() {
  const router = useRouter();
  const params = useParams();
  const isNew = params.id === 'new';
  const [form, setForm] = useState<any>(empty);
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);

  useEffect(() => {
    if (!isNew) {
      adminApi.getTeam().then((list: any[]) => {
        const item = list.find((p: any) => p.id === Number(params.id));
        if (item) setForm({ ...empty, ...Object.fromEntries(FIELDS.map((k) => [k, item[k] ?? (empty as any)[k]])) });
      });
    }
  }, [isNew, params.id]);

  const set = (k: string, v: any) => setForm((f: any) => ({ ...f, [k]: v }));

  const upload = async (file?: File) => {
    if (!file) return;
    setUploading(true);
    try {
      const res = await adminApi.uploadFile(file);
      set('image', res.url || res.path || '');
    } catch { alert('Upload failed.'); } finally { setUploading(false); }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); setSaving(true);
    const data = { ...form, order: Number(form.order) || 0 };
    try {
      if (isNew) await adminApi.createTeamMember(data);
      else await adminApi.updateTeamMember(Number(params.id), data);
      router.push('/admin/team');
    } catch { alert('Save failed.'); } finally { setSaving(false); }
  };

  const inp = 'w-full bg-white border border-slate-200 text-charcoal px-4 py-2.5 text-sm focus:border-brand-red focus:outline-none transition-colors';
  const lbl = 'text-slate-600 text-sm block mb-1.5';

  return (
    <div className="max-w-3xl">
      <div className="flex items-center gap-4 mb-8">
        <button onClick={() => router.back()} className="text-slate-500 hover:text-charcoal"><ArrowLeft size={20} /></button>
        <h2 className="text-xl font-black font-display text-charcoal">{isNew ? 'Add Team Member' : 'Edit Team Member'}</h2>
      </div>
      <Card className="bg-white border-slate-200">
        <CardContent className="p-8">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="grid sm:grid-cols-2 gap-6">
              <div><label className={lbl}>Full name *</label><Input required value={form.name} onChange={(e) => set('name', e.target.value)} className={inp} /></div>
              <div><label className={lbl}>Position *</label><Input required value={form.position} onChange={(e) => set('position', e.target.value)} placeholder="e.g. Managing Director" className={inp} /></div>
            </div>
            <div>
              <label className={lbl}>Photo</label>
              <div className="flex items-start gap-4">
                <div className="h-24 w-20 shrink-0 overflow-hidden rounded-md border border-slate-200 bg-slate-50">
                  {form.image && <img src={form.image} alt="" className="h-full w-full object-cover" />}
                </div>
                <div className="flex-1 space-y-2">
                  <Input value={form.image} onChange={(e) => set('image', e.target.value)} placeholder="Image URL, or upload a photo" className={inp} />
                  <label className="inline-flex cursor-pointer items-center gap-2 rounded-md border border-slate-200 px-3 py-2 text-sm text-slate-600 hover:border-brand-red hover:text-brand-red">
                    <Upload size={14} /> {uploading ? 'Uploading…' : 'Upload photo'}
                    <input type="file" accept="image/*" className="hidden" onChange={(e) => upload(e.target.files?.[0])} />
                  </label>
                  <p className="text-xs text-slate-400">Portrait photos (3:4) look best.</p>
                </div>
              </div>
            </div>
            <div><label className={lbl}>Short bio</label><textarea rows={4} value={form.bio} onChange={(e) => set('bio', e.target.value)} className={inp + ' resize-none'} /></div>
            <div className="grid sm:grid-cols-2 gap-6">
              <div><label className={lbl}>LinkedIn URL</label><Input type="url" value={form.linkedin} onChange={(e) => set('linkedin', e.target.value)} className={inp} /></div>
              <div><label className={lbl}>Display order (lower shows first)</label><Input type="number" value={form.order} onChange={(e) => set('order', e.target.value)} className={inp} /></div>
            </div>
            <label className="flex items-center gap-2 text-slate-600 text-sm cursor-pointer">
              <input type="checkbox" checked={form.published} onChange={(e) => set('published', e.target.checked)} className="accent-brand-red w-4 h-4" /> Show on website
            </label>
            <div className="flex gap-4 pt-2">
              <Button type="submit" disabled={saving} className="btn-primary"><Save size={16} />{saving ? 'Saving...' : 'Save Team Member'}</Button>
              <Button type="button" variant="outline" onClick={() => router.back()}>Cancel</Button>
            </div>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
