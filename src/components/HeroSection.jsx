import { motion } from 'framer-motion';
import { ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { features } from '../data/portalData.js';
import Button from './Button.jsx';
import Logo from './Logo.jsx';

export default function HeroSection() {
  return (
    <section className="relative flex min-h-[620px] overflow-hidden rounded-[2rem] bg-slate-950 p-8 text-white shadow-soft lg:p-12">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(217,4,41,0.6),transparent_28%),radial-gradient(circle_at_80%_0%,rgba(255,255,255,0.18),transparent_24%),linear-gradient(135deg,#151923_0%,#0a0d13_48%,#d90429_130%)]" />
      <div className="absolute inset-0 bg-edison-grid bg-[length:34px_34px] opacity-40" />
      <motion.div
        aria-hidden="true"
        className="absolute right-8 top-16 hidden h-72 w-72 rounded-full border border-white/15 lg:block"
        animate={{ rotate: 360 }}
        transition={{ duration: 34, repeat: Infinity, ease: 'linear' }}
      >
        <div className="absolute left-1/2 top-0 h-5 w-5 -translate-x-1/2 rounded-full bg-edison-red shadow-glow" />
        <div className="absolute bottom-8 left-8 h-4 w-4 rounded-full bg-white/80" />
      </motion.div>

      <div className="relative z-10 flex max-w-2xl flex-col justify-between">
        <Logo />
        <div className="my-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-sm font-semibold backdrop-blur"
          >
            <Sparkles size={16} className="text-red-200" />
            Robotics, drones, Arduino, AI and coding
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="max-w-xl text-5xl font-extrabold leading-[1.02] tracking-tight sm:text-6xl"
          >
            Edison Robotics Centre
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.16 }}
            className="mt-6 max-w-lg text-lg leading-8 text-slate-200"
          >
            A friendly classroom portal where young inventors open lessons, build projects, and track their STEM
            progress with confidence.
          </motion.p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Button icon={ArrowRight}>Enter learning portal</Button>
            <Button variant="secondary">View today&apos;s class</Button>
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {features.map((feature, index) => (
            <motion.div
              key={feature.label}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + index * 0.06 }}
              className="flex items-center gap-3 rounded-2xl border border-white/10 bg-white/10 p-4 backdrop-blur"
            >
              <feature.icon className="text-red-200" size={20} />
              <span className="text-sm font-semibold">{feature.label}</span>
              <CheckCircle2 className="ml-auto text-white/70" size={16} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
