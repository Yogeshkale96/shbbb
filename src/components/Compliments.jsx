import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Heart, ArrowRight } from "lucide-react";

const COMPLIMENTS = [
  { title: "Your smile", emoji: "😊", desc: "It lights up every room you walk into." },
  { title: "Your energy", emoji: "⚡", desc: "The way you bring life to every moment." },
  { title: "Your kindness", emoji: "🤗", desc: "You make people feel loved without even trying." },
  { title: "Your craziness", emoji: "😂", desc: "Because life with you is never boring." },
  { title: "And honestly...", emoji: "❤️", desc: "The way you make ordinary moments special." },
];

export default function Compliments({ onNext }) {
  const [index, setIndex] = useState(0);

  const handleNext = () => {
    if (index < COMPLIMENTS.length - 1) {
      setIndex(index + 1);
    } else {
      onNext();
    }
  };

  const isLast = index === COMPLIMENTS.length - 1;

  return (
    <motion.div
      key="compliments"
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
        className="font-display text-lg md:text-xl mb-2" style={{ color: "#D8C8D8" }}>
        A few things I like about you...
      </motion.h2>

      <motion.div
        animate={{ scale: [1, 1.2, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="mb-8"
      >
        <Heart size={28} style={{ color: "#FF3F91", fill: "#FF3F91" }} />
      </motion.div>

      <div className="relative h-72 w-full max-w-sm flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 40, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -40, scale: 0.8 }}
            transition={{ duration: 0.5, type: "spring" }}
            className="glass rounded-3xl px-8 py-10 max-w-sm w-full"
          >
            <div className="text-4xl mb-4">{COMPLIMENTS[index].emoji}</div>
            <h3 className="font-display text-xl md:text-2xl gradient-text mb-3">
              {COMPLIMENTS[index].title}
            </h3>
            <p className="font-body text-sm leading-relaxed" style={{ color: "#D8C8D8" }}>
              {COMPLIMENTS[index].desc}
            </p>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Progress dots */}
      <div className="flex justify-center gap-2 mt-6 mb-6">
        {COMPLIMENTS.map((_, i) => (
          <div
            key={i}
            className={`h-1.5 rounded-full transition-all duration-300 ${
              i === index ? "w-6" : "w-1.5"
            }`}
            style={{ background: i === index ? "#FF3F91" : "rgba(69,38,79,0.5)" }}
          />
        ))}
      </div>

      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={handleNext}
        className="inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-full font-body text-sm font-medium"
        style={{ background: "linear-gradient(135deg, #FF3F91, #A72DE8)" }}
      >
        {isLast ? "Continue" : "Next"}
        <ArrowRight size={16} />
      </motion.button>
    </motion.div>
  );
}
