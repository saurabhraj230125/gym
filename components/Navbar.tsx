import { useState } from 'react';
import { Dumbbell, Flame, Menu, X } from 'lucide-react';
import { motion } from 'framer-motion';

const navLinks = ['TRY US', 'JOIN US', 'PERSONAL TRAINING', 'CROSSFIT', 'CLASSES'];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-800/80 bg-black/65 backdrop-blur-xl">
      <nav className="mx-auto flex h-20 w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <motion.a
          href="#top"
          className="flex items-center gap-2"
          whileHover={{ x: 2 }}
          transition={{ type: 'spring', stiffness: 280, damping: 18 }}
        >
          <div className="relative">
            <Dumbbell className="h-8 w-8 text-orange-400" />
            <Flame className="absolute -right-1 -top-2 h-4 w-4 text-red-500" />
          </div>
          <span className="font-heading text-4xl font-bold italic text-white">GYMNATION</span>
        </motion.a>

        <div className="hidden items-center gap-6 md:flex">
          {navLinks.map((item) => (
            <a
              key={item}
              href="#"
              className="text-xs font-semibold uppercase tracking-[0.22em] text-zinc-300 transition-colors hover:text-orange-400"
            >
              {item}
            </a>
          ))}
        </div>

        <button
          type="button"
          aria-label="Toggle menu"
          className="rounded-md border border-zinc-700 p-2 text-zinc-200 transition hover:border-orange-500 hover:text-orange-400 md:hidden"
          onClick={() => setOpen((prev) => !prev)}
        >
          {open ? <X size={20} /> : <Menu size={20} />}
        </button>
      </nav>

      {open && (
        <div className="border-t border-zinc-800 bg-zinc-950 px-4 py-3 md:hidden">
          <div className="flex flex-col gap-3">
            {navLinks.map((item) => (
              <a
                key={item}
                href="#"
                className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-300 transition-colors hover:text-orange-400"
              >
                {item}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
