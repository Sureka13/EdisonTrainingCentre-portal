import { Download } from 'lucide-react';
import Button from './Button.jsx';

export default function NotesCard({ note }) {
  return (
    <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5">
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-red-50 text-edison-red dark:bg-red-500/10">
          <note.icon size={22} />
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-edison-red">{note.category}</p>
          <h3 className="mt-1 truncate text-lg font-extrabold text-slate-950 dark:text-white">{note.title}</h3>
          <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">
            {note.type} / {note.size} / {note.updated}
          </p>
        </div>
      </div>
      <div className="mt-5 rounded-2xl border border-dashed border-slate-200 bg-slate-50 p-4 text-sm font-bold text-slate-500 dark:border-white/10 dark:bg-white/5">
        PDF preview
      </div>
      <Button icon={Download} variant="secondary" className="mt-4 w-full">
        Download
      </Button>
    </article>
  );
}
