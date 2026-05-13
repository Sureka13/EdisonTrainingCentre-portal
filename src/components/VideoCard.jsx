import { Play } from 'lucide-react';

export default function VideoCard({ video }) {
  return (
    <article className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-4 shadow-soft dark:border-white/10 dark:bg-white/5">
      <div className="relative grid aspect-video w-32 shrink-0 place-items-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-950 to-edison-red text-white">
        <video.icon size={26} />
        <div className="absolute bottom-2 right-2 rounded-full bg-black/40 px-2 py-1 text-[11px] font-bold">{video.duration}</div>
      </div>
      <div className="min-w-0">
        <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-edison-red">{video.module}</p>
        <h3 className="mt-1 text-base font-extrabold text-slate-950 dark:text-white">{video.title}</h3>
        <button className="mt-3 inline-flex items-center gap-2 text-sm font-extrabold text-edison-red">
          <Play size={15} />
          Watch
        </button>
      </div>
    </article>
  );
}
