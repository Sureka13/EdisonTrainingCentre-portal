import { motion } from 'framer-motion';
import { stats } from '../data/portalData.js';

export default function DashboardStats() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {stats.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          whileHover={{ y: -4 }}
          className="rounded-3xl border border-slate-200 bg-white p-5 shadow-soft dark:border-white/10 dark:bg-white/5"
        >
          <div className={`mb-5 grid h-12 w-12 place-items-center rounded-2xl bg-gradient-to-br ${stat.color} text-white`}>
            <stat.icon size={22} />
          </div>
          <p className="text-3xl font-extrabold text-slate-950 dark:text-white">{stat.value}</p>
          <p className="mt-1 text-sm font-semibold text-slate-500 dark:text-slate-400">{stat.label}</p>
        </motion.div>
      ))}
    </div>
  );
}
