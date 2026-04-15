import { useState } from 'react';
import { motion } from 'framer-motion';
import { Plus } from 'lucide-react';

const faqs = [
  {
    q: 'How do I book a free gym trial at Gymnation?',
    a: 'Click the WhatsApp button on this page to message us directly at 083359 56466 and schedule your slot.',
  },
  {
    q: 'Where is Gymnation located?',
    a: 'We are located at F-3, Sector 4, Bokaro Steel City, Jharkhand 827004.',
  },
  {
    q: 'What are the gym timings?',
    a: 'We are open Monday through Saturday from 6:00 AM to 9:30 PM. We are closed on Sundays.',
  },
  {
    q: 'Do I need to bring anything for my free trial?',
    a: 'Just bring comfortable workout clothes, sports shoes, and a water bottle.',
  },
];

export default function FAQ() {
  const [activeIndex, setActiveIndex] = useState(0);

  return (
    <motion.section
      className="bg-black py-16 sm:py-20"
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.65, ease: 'easeOut' }}
    >
      <div className="mx-auto w-full max-w-5xl px-4 sm:px-6 lg:px-8">
        <h2 className="mb-8 text-center text-5xl font-bold leading-[0.95] text-white sm:text-6xl">
          FREQUENTLY ASKED <span className="text-orange-500">QUESTIONS</span>
        </h2>

        <div className="overflow-hidden rounded-2xl border border-zinc-800 bg-zinc-950/70">
          {faqs.map((item, index) => {
            const isOpen = activeIndex === index;
            return (
              <div key={item.q} className="border-b border-zinc-800 last:border-b-0">
                <button
                  type="button"
                  onClick={() => setActiveIndex(isOpen ? -1 : index)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                >
                  <span className="text-lg font-semibold text-zinc-100 sm:text-xl">{item.q}</span>
                  <motion.span
                    animate={{ rotate: isOpen ? 45 : 0 }}
                    transition={{ duration: 0.2 }}
                    className="text-orange-400"
                  >
                    <Plus size={22} />
                  </motion.span>
                </button>

                <motion.div
                  initial={false}
                  animate={{ height: isOpen ? 'auto' : 0, opacity: isOpen ? 1 : 0 }}
                  transition={{ duration: 0.25, ease: 'easeInOut' }}
                  className="overflow-hidden"
                >
                  <p className="px-5 pb-5 text-zinc-300 sm:px-6 sm:pb-6">{item.a}</p>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}
