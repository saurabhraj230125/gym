import { Clock3, MapPin, MessageCircle, ShieldCheck, Star } from 'lucide-react';
import { motion } from 'framer-motion';

const WHATSAPP_LINK = 'https://wa.me/9108335956466';

const infoPoints = [
  {
    icon: Star,
    text: '4.7 stars from 367+ Google reviews.',
    iconClass: 'text-yellow-400 fill-yellow-400/20',
  },
  {
    icon: MapPin,
    text: 'F-3, Sector 4, Bokaro Steel City, Jharkhand 827004.',
    iconClass: 'text-orange-400',
  },
  {
    icon: Clock3,
    text: 'Monday - Saturday: 6:00 AM - 9:30 PM (Sunday Closed).',
    iconClass: 'text-orange-400',
  },
  {
    icon: ShieldCheck,
    text: 'CCTV on all floors. Safe, professional environment.',
    iconClass: 'text-orange-400',
  },
];

export default function LocationInfo() {
  return (
    <motion.section
      className="relative border-y border-zinc-900 bg-zinc-950 py-16 sm:py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:gap-14 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="space-y-6"
        >
          <div>
            <h2 className="text-5xl font-bold leading-[0.92] text-white sm:text-6xl">
              FREE GYM TRIAL <span className="text-orange-500">IN SECTOR 4</span>
            </h2>
            <p className="mt-4 max-w-xl text-lg text-zinc-300">
              10,000 sq ft. Premium equipment. Open till 9:30 PM.
            </p>
          </div>

          <div className="space-y-4 rounded-2xl border border-zinc-800 bg-zinc-900/50 p-5">
            {infoPoints.map(({ icon: Icon, text, iconClass }) => (
              <div key={text} className="flex items-start gap-3">
                <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${iconClass}`} />
                <p className="text-zinc-200">{text}</p>
              </div>
            ))}
          </div>

          <motion.a
            href={WHATSAPP_LINK}
            target="_blank"
            rel="noreferrer"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.98 }}
            className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#25D366] px-7 py-4 text-sm font-bold uppercase tracking-[0.07em] text-white shadow-glow sm:w-auto sm:text-base"
          >
            <MessageCircle size={20} />
            BOOK FREE TRIAL ON WHATSAPP
          </motion.a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="space-y-5"
        >
          <div className="overflow-hidden rounded-2xl border border-zinc-800">
            <iframe
              title="Gymnation Location Map"
              src="https://www.google.com/maps?q=Sector%204%2C%20Bokaro%20Steel%20City&output=embed"
              className="h-72 w-full sm:h-80"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
            />
          </div>

          <div className="relative overflow-hidden rounded-2xl border border-zinc-800">
            <img
              src="https://images.unsplash.com/photo-1534368959876-26bf04f2c947?auto=format&fit=crop&w=1200&q=80"
              alt="Motivational training"
              className="h-64 w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/35 to-transparent" />
            <p className="absolute bottom-4 left-4 -skew-x-6 text-5xl font-bold text-white sm:text-6xl">WORK IT</p>
          </div>
        </motion.div>
      </div>
    </motion.section>
  );
}
