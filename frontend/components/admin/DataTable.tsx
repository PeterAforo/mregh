'use client';
import { Pencil, Trash2, Plus, Loader2 } from 'lucide-react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';

interface Column { key: string; label: string; render?: (val: any, row: any) => React.ReactNode; }
interface Props {
  title: string; data: any[]; columns: Column[]; loading?: boolean;
  onAdd?: () => void; onEdit?: (row: any) => void; onDelete?: (row: any) => void;
}

export default function DataTable({ title, data, columns, loading, onAdd, onEdit, onDelete }: Props) {
  return (
    <div>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-black font-display text-charcoal">{title}</h2>
        {onAdd && (
          <Button onClick={onAdd} className="btn-primary">
            <Plus size={16} /> Add New
          </Button>
        )}
      </div>
      <Card className="bg-white border-slate-200 overflow-hidden">
        {loading ? (
          <div className="flex items-center justify-center py-16">
            <Loader2 size={32} className="text-brand-red animate-spin" />
          </div>
        ) : data.length === 0 ? (
          <div className="text-center py-16 text-slate-500">No records found.</div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-slate-200">
                  {columns.map(col => (
                    <th key={col.key} className="text-left px-6 py-4 text-slate-500 text-xs uppercase tracking-wider font-semibold">
                      {col.label}
                    </th>
                  ))}
                  {(onEdit || onDelete) && <th className="px-6 py-4 text-slate-500 text-xs uppercase tracking-wider text-right">Actions</th>}
                </tr>
              </thead>
              <tbody>
                {data.map((row, i) => (
                  <tr key={row.id || i} className="border-b border-slate-200 last:border-0 hover:bg-slate-50 transition-colors">
                    {columns.map(col => (
                      <td key={col.key} className="px-6 py-4 text-slate-600 text-sm">
                        {col.render ? col.render(row[col.key], row) : String(row[col.key] ?? '—')}
                      </td>
                    ))}
                    {(onEdit || onDelete) && (
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2 justify-end">
                          {onEdit && (
                            <button onClick={() => onEdit(row)} className="w-8 h-8 bg-slate-50 border border-slate-200 hover:bg-brand-red hover:border-brand-red hover:text-white flex items-center justify-center text-slate-600 transition-colors rounded-md">
                              <Pencil size={14} />
                            </button>
                          )}
                          {onDelete && (
                            <button onClick={() => onDelete(row)} className="w-8 h-8 bg-slate-50 border border-slate-200 hover:bg-red-50 hover:border-red-200 hover:text-red-600 flex items-center justify-center text-slate-600 transition-colors rounded-md">
                              <Trash2 size={14} />
                            </button>
                          )}
                        </div>
                      </td>
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </Card>
    </div>
  );
}
