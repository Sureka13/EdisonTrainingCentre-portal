import { motion } from 'framer-motion';
import { Clock3 } from 'lucide-react';

export default function LessonCard({ lesson }) {
  return (
    <motion.article
      whileHover={{ y: -4 }}
      className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5"
    >
      <div className="flex items-start gap-4">
        <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-edison-red text-white shadow-glow">
          <lesson.icon size={22} />
        </div>
        <div>
          <p className="text-sm font-bold uppercase tracking-[0.16em] text-edison-red">{lesson.title}</p>
          <h3 className="mt-1 text-xl font-extrabold text-slate-950 dark:text-white">{lesson.subtitle}</h3>
          <p className="mt-2 flex items-center gap-2 text-sm font-semibold text-slate-500 dark:text-slate-400">
            <Clock3 size={16} />
            {lesson.time}
          </p>
        </div>
      </div>
      <div className="mt-5 grid gap-2">
        {lesson.checklist.map((item) => (
          <div key={item} className="rounded-2xl bg-slate-50 px-4 py-3 text-sm font-semibold text-slate-700 dark:bg-white/5 dark:text-slate-200">
            {item}
          </div>
        ))}
      </div>
    </motion.article>
  );
}
