import { motion } from 'framer-motion';

export default function Button({ children, className = '', icon: Icon, variant = 'primary', type = 'button', ...props }) {
  const variants = {
    primary: 'bg-edison-red text-white shadow-glow hover:bg-edison-redDark',
    secondary:
      'bg-white text-slate-900 ring-1 ring-slate-200 hover:bg-slate-50 dark:bg-white/10 dark:text-white dark:ring-white/10 dark:hover:bg-white/15',
    ghost: 'text-slate-700 hover:bg-slate-100 dark:text-slate-200 dark:hover:bg-white/10',
  };

  return (
    <motion.button
      whileHover={{ y: -1, scale: 1.01 }}
      whileTap={{ scale: 0.98 }}
      className={`inline-flex items-center justify-center gap-2 rounded-2xl px-5 py-3 text-sm font-bold transition ${variants[variant]} ${className}`}
      type={type}
      {...props}
    >
      {Icon && <Icon size={18} />}
      {children}
    </motion.button>
  );
}
