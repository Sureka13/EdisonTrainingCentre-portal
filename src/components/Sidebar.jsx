import { motion } from 'framer-motion';
import { NavLink } from 'react-router-dom';
import { BookOpen, GraduationCap, Home, LayoutDashboard, Shield, UsersRound, X } from 'lucide-react';
import Logo from './Logo.jsx';

const navItems = [
  { label: 'Dashboard', path: '/dashboard', icon: LayoutDashboard },
  { label: 'Courses', path: '/courses', icon: GraduationCap },
  { label: 'Notes', path: '/notes', icon: BookOpen },
  { label: 'Classroom', path: '/classroom', icon: UsersRound },
  { label: 'Teacher Admin', path: '/teacher', icon: Shield },
];

function NavItems({ onClose }) {
  return (
    <nav className="mt-8 space-y-2">
      {navItems.map((item) => (
        <NavLink
          key={item.path}
          to={item.path}
          onClick={onClose}
          className={({ isActive }) =>
            `flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-bold transition ${
              isActive
                ? 'bg-edison-red text-white shadow-glow'
                : 'text-slate-600 hover:bg-slate-100 hover:text-slate-950 dark:text-slate-300 dark:hover:bg-white/10 dark:hover:text-white'
            }`
          }
        >
          <item.icon size={19} />
          {item.label}
        </NavLink>
      ))}
    </nav>
  );
}

export default function Sidebar({ open, onClose }) {
  return (
    <>
      {open && <button aria-label="Close sidebar overlay" className="fixed inset-0 z-40 bg-slate-950/40 lg:hidden" onClick={onClose} />}
      <aside className="fixed inset-y-0 left-0 z-50 hidden w-72 border-r border-slate-200 bg-white p-5 dark:border-white/10 dark:bg-[#10121b] lg:block">
        <Logo />
        <NavItems />
        <div className="absolute bottom-5 left-5 right-5 rounded-3xl bg-slate-950 p-5 text-white dark:bg-white/10">
          <div className="mb-4 grid h-11 w-11 place-items-center rounded-2xl bg-edison-red">
            <Home size={20} />
          </div>
          <p className="text-sm font-extrabold">Classroom Laptop Mode</p>
          <p className="mt-2 text-xs leading-5 text-slate-300">Designed for focused student learning during guided STEM sessions.</p>
        </div>
      </aside>

      <motion.aside
        initial={false}
        animate={{ x: open ? 0 : '-100%' }}
        transition={{ type: 'spring', stiffness: 280, damping: 30 }}
        className="fixed inset-y-0 left-0 z-50 w-72 border-r border-slate-200 bg-white p-5 shadow-2xl dark:border-white/10 dark:bg-[#10121b] lg:hidden"
      >
        <div className="flex items-center justify-between">
          <Logo />
          <button className="rounded-2xl p-2 text-slate-500 hover:bg-slate-100 dark:hover:bg-white/10" onClick={onClose}>
            <X size={22} />
          </button>
        </div>
        <NavItems onClose={onClose} />
      </motion.aside>
    </>
  );
}
