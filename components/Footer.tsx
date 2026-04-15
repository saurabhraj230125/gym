import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WHATSAPP_LINK = 'https://wa.me/9108335956466';

export default function Footer() {
  return (
    <motion.footer
      className="border-t border-zinc-900 bg-zinc-950"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <h3 className="mx-auto max-w-4xl text-center text-5xl font-bold leading-[0.95] text-white sm:text-6xl">
          READY? YOUR FREE GYM TRIAL IS ONE MESSAGE AWAY.
        </h3>

        <div className="mt-8 flex justify-center">
          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-bold uppercase tracking-[0.07em] text-white shadow-glow sm:text-base"
          >
            <MessageCircle size={20} />
            BOOK FREE TRIAL ON WHATSAPP
          </motion.a>
        </div>

        <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-zinc-800 pt-6 text-sm text-zinc-400 md:flex-row">
          <p>Gymnation (जिम्नेशन) | F-3, Sector 4, Bokaro Steel City</p>
          <a href="tel:08335956466" className="font-semibold text-zinc-300 transition hover:text-orange-400">
            Call: 083359 56466
          </a>
        </div>
      </div>
    </motion.footer>
  );
}
