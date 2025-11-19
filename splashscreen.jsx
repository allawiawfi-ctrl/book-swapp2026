import { motion, AnimatePresence } from "framer-motion";
import "../styles/fonts.css";
import { useState, useEffect } from "react";

export default function SplashScreen() {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(false), 2000); // يظهر 2 ثانية
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="splash"
          className="fixed inset-0 bg-[#C9B6D3] flex items-center justify-center z-[9999] overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.8 }}
        >
          {/* دوائر الطاقة */}
          <motion.div
            className="absolute w-40 h-40 rounded-full border-4 border-[#FFD700] opacity-30"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.3, 1], opacity: [0.3, 0.15, 0.3] }}
            transition={{ duration: 2, repeat: visible ? Infinity : 0, ease: "easeInOut" }}
          />
          <motion.div
            className="absolute w-64 h-64 rounded-full border-2 border-orange-300 opacity-20"
            initial={{ scale: 0 }}
            animate={{ scale: [1, 1.5, 1], opacity: [0.2, 0.1, 0.2] }}
            transition={{ duration: 2.2, repeat: visible ? Infinity : 0, ease: "easeInOut" }}
          />

          {/* اللوجو */}
          <motion.img
            src="/assets/newlogo.png"
            alt="Logo"
            className="w-32 h-32 object-contain relative z-10"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: [1, 1.1, 1], opacity: 1 }}
            exit={{ scale: 0.5, opacity: 0 }}
            transition={{ duration: 1.5, ease: "easeInOut" }}
          />

          {/* النص */}
          <motion.span
            className="absolute bottom-20 text-[#FFD700] font-semibold text-lg"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 20 }}
            transition={{ duration: 1 }}
          >
             Exchange Worlds Discover Stories.
          </motion.span>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
