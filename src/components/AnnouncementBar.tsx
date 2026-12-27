import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const AnnouncementBar: React.FC = () => {
  const { siteContent } = useStore();
  const [dismissed, setDismissed] = useState(false);
  const [index, setIndex] = useState(0);

  const messages = siteContent.announcementMessages.length
    ? siteContent.announcementMessages
    : ['Complimentary Delivery on Orders Over ৳2,500'];

  useEffect(() => {
    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % messages.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [messages.length]);

  if (dismissed) return null;

  return (
    <div className="relative flex h-9 items-center justify-center overflow-hidden bg-[#111111] px-8 text-white">
      <AnimatePresence mode="wait">
        <motion.p
          key={`${index}-${messages[index]}`}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="truncate text-center text-[11px] font-medium tracking-[0.14em] uppercase"
        >
          {messages[index]}
        </motion.p>
      </AnimatePresence>
      <button
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Dismiss announcement"
        className="absolute right-3 flex h-7 w-7 items-center justify-center text-white/60 transition-colors hover:text-white"
      >
        <X className="h-3.5 w-3.5" strokeWidth={1.5} />
      </button>
    </div>
  );
};
