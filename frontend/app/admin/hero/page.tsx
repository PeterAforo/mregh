'use client';
import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { adminApi } from '@/lib/api';

export default function AdminHero() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const load = async () => { setLoading(true); try { setData((await adminApi.getHeroSlides()).filter((s: any) => s.ctaLink === '360')); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);
  const del = async (id: number) => { if (!confirm('Delete this scene?')) return; await adminApi.deleteHeroSlide(id); load(); };
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black font-display text-charcoal">360° Hero Scenes</h2>
        <Button asChild className="btn-primary">
          <Link href="/admin/hero/new"><Plus size={16} /> Add 360° Scene</Link>
        </Button>
      </div>
      <Card className="bg-white border-slate-200">
        {loading ? <div className="flex items-center justify-center py-16"><Loader2 size={32} className="text-brand-red animate-spin" /></div> : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead><tr className="border-b border-slate-200">{['Scene', 'Label', 'Order', 'Status', 'Actions'].map(h => <th key={h} className="text-left px-6 py-4 text-slate-500 text-xs uppercase">{h}</th>)}</tr></thead>
              <tbody>
                {data.map(row => (
                  <tr key={row.id} className="border-b border-slate-200 last:border-0 hover:bg-slate-50">
                    <td className="px-6 py-4 text-charcoal text-sm font-medium">{row.title}</td>
                    <td className="px-6 py-4 text-slate-600 text-sm max-w-xs truncate">{row.subtitle}</td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{row.order}</td>
                    <td className="px-6 py-4"><span className={`text-xs font-bold uppercase px-2 py-1 rounded ${row.published ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}>{row.published ? 'Published' : 'Draft'}</span></td>
                    <td className="px-6 py-4"><div className="flex gap-2">
                      <Link href={`/admin/hero/${row.id}`} className="w-8 h-8 bg-slate-50 border border-slate-200 hover:bg-brand-red hover:border-brand-red hover:text-white flex items-center justify-center text-slate-600 transition-colors rounded-md"><Pencil size={14} /></Link>
                      <button onClick={() => del(row.id)} className="w-8 h-8 bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 flex items-center justify-center text-slate-600 transition-colors rounded-md"><Trash2 size={14} /></button>
                    </div></td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length === 0 && <div className="text-center py-16 text-slate-500">No 360° scenes yet. The homepage is using the built-in stock panoramas until you add your own.</div>}
          </div>
        )}
      </Card>
    </div>
  );
}
