'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { Plus, Pencil, Trash2, Eye, EyeOff, Loader2 } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { adminApi } from '@/lib/api';

export default function AdminProjects() {
  const [data, setData] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  const load = async () => { setLoading(true); try { setData(await adminApi.getProjects()); } finally { setLoading(false); } };
  useEffect(() => { load(); }, []);

  const del = async (id: number) => {
    if (!confirm('Delete this project?')) return;
    await adminApi.deleteProject(id); load();
  };

  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black font-display text-charcoal">Projects</h2>
        <Button asChild className="btn-primary">
          <Link href="/admin/projects/new"><Plus size={16} /> Add Project</Link>
        </Button>
      </div>
      <Card className="bg-white border-slate-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16"><Loader2 size={32} className="text-brand-red animate-spin" /></div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  {['Title', 'Category', 'Location', 'Status', 'Actions'].map(h => (
                    <th key={h} className="text-left px-6 py-4 text-slate-500 text-xs uppercase tracking-wider">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {data.map((row) => (
                  <tr key={row.id} className="border-b border-slate-200 last:border-0 hover:bg-slate-50 transition-colors">
                    <td className="px-6 py-4 text-charcoal text-sm font-medium">{row.title}</td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{row.category}</td>
                    <td className="px-6 py-4 text-slate-600 text-sm">{row.location}</td>
                    <td className="px-6 py-4">
                      <span className={`text-xs font-bold uppercase px-2 py-1 rounded ${row.published ? 'bg-green-50 text-green-700' : 'bg-slate-100 text-slate-500'}`}>
                        {row.published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        <Link href={`/admin/projects/${row.id}`} className="w-8 h-8 bg-slate-50 border border-slate-200 hover:bg-brand-red hover:border-brand-red hover:text-white flex items-center justify-center text-slate-600 transition-colors rounded-md">
                          <Pencil size={14} />
                        </Link>
                        <button onClick={() => del(row.id)} className="w-8 h-8 bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 flex items-center justify-center text-slate-600 transition-colors rounded-md">
                          <Trash2 size={14} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {data.length === 0 && <div className="text-center py-16 text-slate-500">No projects yet.</div>}
          </div>
        )}
      </Card>
    </div>
  );
}
