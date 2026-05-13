import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import Button from './Button.jsx';

export default function CourseCard({ course }) {
  return (
    <motion.article
      whileHover={{ y: -6 }}
      className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-soft dark:border-white/10 dark:bg-white/5"
    >
      <div className="relative h-44 overflow-hidden">
        <img src={course.image} alt="" className="h-full w-full object-cover transition duration-500 hover:scale-105" />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 to-transparent" />
        <div className="absolute bottom-4 left-4 flex items-center gap-2 rounded-full bg-white/90 px-3 py-2 text-xs font-extrabold text-edison-red backdrop-blur">
          <course.icon size={15} />
          {course.tag}
        </div>
      </div>
      <div className="p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-extrabold text-slate-950 dark:text-white">{course.title}</h3>
            <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">Teacher: {course.teacher}</p>
          </div>
          <div className="grid h-11 w-11 place-items-center rounded-2xl bg-red-50 text-edison-red dark:bg-red-500/10">
            <course.icon size={22} />
          </div>
        </div>
        <div className="mt-6">
          <div className="mb-2 flex justify-between text-xs font-extrabold uppercase tracking-[0.12em] text-slate-500">
            <span>Progress</span>
            <span>{course.progress}%</span>
          </div>
          <div className="h-3 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
            <div className="h-full rounded-full bg-edison-red" style={{ width: `${course.progress}%` }} />
          </div>
        </div>
        <Button icon={ArrowRight} className="mt-6 w-full">
          Continue
        </Button>
      </div>
    </motion.article>
  );
}
