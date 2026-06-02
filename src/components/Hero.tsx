import { motion } from 'motion/react';

interface HeroProps {
  onScrollToSection: (sectionId: string) => void;
}

const WHATSAPP_URL = 'https://wa.me/923001274712';

export default function Hero({ onScrollToSection }: HeroProps) {
  return (
    <section id="home" className="relative min-h-[92vh] overflow-hidden bg-[#0d0d0c] pt-28">
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&q=80&w=1600"
          alt="YumYard signature smash burger"
          referrerPolicy="no-referrer"
          className="h-full w-full object-cover opacity-42"
        />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(13,13,12,0.96)_0%,rgba(13,13,12,0.82)_42%,rgba(13,13,12,0.44)_100%)]" />
        <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#0d0d0c] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto flex min-h-[calc(92vh-7rem)] max-w-7xl items-center px-4 pb-12 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            className="mb-5 inline-flex rounded-full border border-white/12 bg-white/[0.06] px-4 py-2 text-xs font-black uppercase tracking-[0.24em] text-neutral-200"
          >
            Open daily 11 AM - 11 PM
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.05 }}
            className="font-display text-5xl font-black leading-[0.95] tracking-tight text-white sm:text-6xl lg:text-7xl"
          >
            YumYard Smash Burgers
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="mt-6 max-w-2xl text-base leading-8 text-neutral-300 sm:text-lg"
          >
            Hot griddle burgers, crisp waffle fries, loaded shakes, and quick WhatsApp ordering from one focused fast
            food kitchen.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-8 flex flex-col gap-3 sm:flex-row"
          >
            <button
              onClick={() => onScrollToSection('menu')}
              className="rounded-full bg-primary px-7 py-4 text-sm font-black text-white shadow-xl shadow-primary/20 transition hover:-translate-y-0.5 hover:bg-primary-dark"
            >
              View Menu
            </button>
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-full bg-[#25D366] px-7 py-4 text-center text-sm font-black text-[#062b14] shadow-xl shadow-[#25D366]/15 transition hover:-translate-y-0.5 hover:bg-[#32e276]"
            >
              Order on WhatsApp
            </a>
            <button
              onClick={() => onScrollToSection('builder')}
              className="rounded-full border border-white/14 bg-white/[0.06] px-7 py-4 text-sm font-black text-white transition hover:bg-white/[0.1]"
            >
              Build Your Burger
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="mt-10 grid max-w-2xl grid-cols-1 gap-3 sm:grid-cols-3"
          >
            {[
              ['15 min', 'average pickup time'],
              ['4.9/5', 'guest rating'],
              ['Halal', 'fresh daily prep'],
            ].map(([value, label]) => (
              <div key={value} className="border-l border-white/14 pl-4">
                <p className="font-display text-2xl font-black text-white">{value}</p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-wide text-neutral-400">{label}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}
