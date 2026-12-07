import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '@/context/appStore.js';

export default function Toast() {
  const toast = useAppStore(s => s.toast);

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key="toast"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 16 }}
          transition={{ duration: 0.18 }}
          className="fixed bottom-6 right-6 z-[999] bg-gray-800 text-white px-4 py-2.5 rounded-lg text-[13px] shadow-xl pointer-events-none"
        >
          {toast}
        </motion.div>
      )}
    </AnimatePresence>
  );
}
