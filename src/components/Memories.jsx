import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, ArrowRight } from "lucide-react";
import shhImage from "../assets/shh.jpeg";

const MEMORIES = [
  { src: shhImage, caption: "One beautiful memory" },
];

export default function Memories({ onNext }) {
  const [index, setIndex] = useState(0);

  const prev = () => setIndex((i) => (i === 0 ? MEMORIES.length - 1 : i - 1));
  const next = () => setIndex((i) => (i === MEMORIES.length - 1 ? 0 : i + 1));

  return (
    <motion.div
      key="memories"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-display text-lg md:text-xl mb-8" style={{ color: "#D8C8D8" }}>
        📸 Memories
      </motion.h2>

      <div className="relative w-full max-w-sm flex items-center justify-center gap-4">
        {MEMORIES.length > 1 && (
        <motion.button
          whileHover={{ scale: 1.2, color: "#FF3F91" }}
          whileTap={{ scale: 0.9 }}
          onClick={prev}
          className="transition-colors z-10"
          style={{ color: "rgba(169,148,168,0.5)" }}
        >
          <ChevronLeft size={32} />
        </motion.button>
        )}

        <div className="relative flex items-center justify-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={index}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4 }}
              className="glass rounded-2xl overflow-hidden flex flex-col"
            >
              <div className="flex items-center justify-center overflow-hidden" style={{ background: "linear-gradient(135deg, rgba(167,45,232,0.15), rgba(255,63,145,0.1))" }}>
                <img
                  src={MEMORIES[index].src}
                  alt="Memory"
                  className="max-w-full max-h-[70vh] object-contain"
                />
              </div>
              <div className="px-4 py-3">
                <p className="font-body text-sm" style={{ color: "#D8C8D8" }}>
                  {MEMORIES[index].caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {MEMORIES.length > 1 && (
        <motion.button
          whileHover={{ scale: 1.2, color: "#FF3F91" }}
          whileTap={{ scale: 0.9 }}
          onClick={next}
          className="transition-colors z-10"
          style={{ color: "rgba(169,148,168,0.5)" }}
        >
          <ChevronRight size={32} />
        </motion.button>
        )}
      </div>

      {/* Dots */}
      {MEMORIES.length > 1 && (
      <div className="flex justify-center gap-2 mt-6 mb-6">
        {MEMORIES.map((_, i) => (
          <button
            key={i}
            onClick={() => setIndex(i)}
            className={`h-2 rounded-full transition-all duration-300 ${
              i === index ? "w-6" : "w-2"
            }`}
            style={{ background: i === index ? "#FF3F91" : "rgba(69,38,79,0.5)" }}
          />
        ))}
      </div>
      )}

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={onNext}
        className="inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-full font-body text-sm font-medium"
        style={{ background: "linear-gradient(135deg, #FF3F91, #A72DE8)" }}
      >
        Continue
        <ArrowRight size={16} />
      </motion.button>
    </motion.div>
  );
}
