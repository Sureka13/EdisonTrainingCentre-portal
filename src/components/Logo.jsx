import { Bot } from 'lucide-react';

export default function Logo({ compact = false }) {
  return (
    <div className="flex items-center gap-3">
      <div className="grid h-11 w-11 shrink-0 place-items-center rounded-2xl bg-edison-red text-white shadow-glow">
        <Bot size={24} />
      </div>
      {!compact && (
        <div>
          <p className="text-base font-extrabold leading-tight text-slate-950 dark:text-white">Edison Robotics</p>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-edison-red">STEM Portal</p>
        </div>
      )}
    </div>
  );
}
