import { useState } from 'react';
import { Bell, LogOut, Menu, Moon, Search, Sun } from 'lucide-react';
import { notifications, student } from '../data/portalData.js';
import { useAuth } from '../hooks/useAuth.jsx';
import { useTheme } from '../hooks/useTheme.jsx';

export default function Navbar({ onMenu }) {
  const [open, setOpen] = useState(false);
  const { theme, toggleTheme } = useTheme();
  const { currentUser, logout } = useAuth();
  const activeUser = currentUser || student;

  return (
    <header className="sticky top-0 z-30 border-b border-slate-200 bg-edison-cloud/90 px-4 py-4 backdrop-blur-xl dark:border-white/10 dark:bg-[#090b10]/90 sm:px-6 lg:px-8">
      <div className="flex items-center gap-3">
        <button className="rounded-2xl p-3 text-slate-600 hover:bg-white dark:text-slate-200 dark:hover:bg-white/10 lg:hidden" onClick={onMenu}>
          <Menu size={22} />
        </button>
        <div className="hidden min-w-0 flex-1 items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 shadow-sm dark:border-white/10 dark:bg-white/5 md:flex">
          <Search size={18} className="text-slate-400" />
          <input
            className="w-full bg-transparent text-sm font-semibold outline-none placeholder:text-slate-400"
            placeholder="Search lessons, notes, projects..."
          />
        </div>
        <button
          className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:text-slate-100 dark:ring-white/10"
          onClick={toggleTheme}
          aria-label="Toggle dark mode"
        >
          {theme === 'dark' ? <Sun size={20} /> : <Moon size={20} />}
        </button>
        <div className="relative">
          <button
            className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:text-slate-100 dark:ring-white/10"
            onClick={() => setOpen((current) => !current)}
            aria-label="Open notifications"
          >
            <Bell size={20} />
            <span className="absolute right-2 top-2 h-2.5 w-2.5 rounded-full bg-edison-red" />
          </button>
          {open && (
            <div className="absolute right-0 mt-3 w-80 rounded-3xl border border-slate-200 bg-white p-3 shadow-soft dark:border-white/10 dark:bg-[#10121b]">
              <p className="px-3 py-2 text-xs font-extrabold uppercase tracking-[0.16em] text-edison-red">Notifications</p>
              {notifications.map((item) => (
                <div key={item} className="rounded-2xl px-3 py-3 text-sm font-semibold text-slate-700 hover:bg-slate-50 dark:text-slate-200 dark:hover:bg-white/5">
                  {item}
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="flex items-center gap-3 rounded-2xl bg-white px-3 py-2 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:ring-white/10">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-edison-red text-sm font-extrabold text-white">{activeUser.avatar}</div>
          <div className="hidden sm:block">
            <p className="text-sm font-extrabold text-slate-950 dark:text-white">{activeUser.name}</p>
            <p className="text-xs font-semibold text-slate-500 dark:text-slate-400">{activeUser.level}</p>
          </div>
        </div>
        <button
          className="grid h-12 w-12 place-items-center rounded-2xl bg-white text-slate-700 shadow-sm ring-1 ring-slate-200 dark:bg-white/5 dark:text-slate-100 dark:ring-white/10"
          onClick={logout}
          aria-label="Logout"
        >
          <LogOut size={20} />
        </button>
      </div>
    </header>
  );
}
