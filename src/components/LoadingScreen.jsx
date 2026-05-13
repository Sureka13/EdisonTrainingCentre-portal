import { motion } from 'framer-motion';
import Logo from './Logo.jsx';

export default function LoadingScreen() {
  return (
    <div className="grid min-h-screen place-items-center bg-edison-cloud dark:bg-[#090b10]">
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex flex-col items-center gap-5"
      >
        <Logo />
        <div className="h-2 w-64 overflow-hidden rounded-full bg-slate-200 dark:bg-white/10">
          <motion.div
            className="h-full rounded-full bg-edison-red"
            initial={{ x: '-100%' }}
            animate={{ x: '100%' }}
            transition={{ repeat: Infinity, duration: 1.2, ease: 'easeInOut' }}
          />
        </div>
      </motion.div>
    </div>
  );
}
