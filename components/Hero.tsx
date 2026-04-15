import { MessageCircle } from 'lucide-react';
import { motion } from 'framer-motion';

const WHATSAPP_LINK = 'https://wa.me/9108335956466';

export default function Hero() {
  return (
    <motion.section
      id="top"
      className="relative isolate flex min-h-[88vh] items-center overflow-hidden"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <img
        src="https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=1800&q=80"
        alt="Gym workout"
        className="absolute inset-0 h-full w-full object-cover"
      />
      <div className="absolute inset-0 bg-hero-overlay" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-black/80" />

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 pt-20 sm:px-6 lg:px-8">
        <motion.h1
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl -skew-x-6 text-7xl font-bold leading-[0.88] text-white sm:text-8xl md:text-9xl"
        >
          FREE GYM <span className="text-orange-500">TRIAL</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-5 max-w-xl text-base text-zinc-300 sm:text-lg"
        >
          Push past limits at Bokaro's most intense training floor. Claim your free trial and step into a stronger version of yourself.
        </motion.p>

        <motion.a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noreferrer"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.98 }}
          animate={{ boxShadow: ['0 0 0px rgba(37,211,102,0.3)', '0 0 24px rgba(37,211,102,0.65)', '0 0 0px rgba(37,211,102,0.3)'] }}
          transition={{
            scale: { duration: 0.2 },
            boxShadow: { duration: 1.8, repeat: Infinity, ease: 'easeInOut' },
          }}
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-bold uppercase tracking-[0.07em] text-white sm:text-base"
        >
          <MessageCircle size={20} />
          BOOK FREE TRIAL ON WHATSAPP
        </motion.a>
      </div>
    </motion.section>
  );
}
