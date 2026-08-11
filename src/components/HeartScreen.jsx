import { useState } from "react";
import { motion } from "framer-motion";
import { Heart } from "lucide-react";

export default function HeartScreen({ onNext }) {
  const [clicked, setClicked] = useState(false);

  const handleClick = () => {
    setClicked(true);
    setTimeout(onNext, 800);
  };

  return (
    <motion.div
      key="heart"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.h2
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="font-display text-xl md:text-2xl mb-4"
        style={{ color: "#FFF7FA" }}
      >
        Okay... you found it.
      </motion.h2>

      <motion.p
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="font-body text-sm md:text-base mb-12"
        style={{ color: "#A994A8" }}
      >
        Now tap the heart ❤️
      </motion.p>

      <motion.button
        onClick={handleClick}
        initial={{ scale: 0 }}
        animate={
          clicked
            ? { scale: [1, 1.5, 0], opacity: [1, 1, 0] }
            : { scale: 1 }
        }
        transition={
          clicked
            ? { duration: 0.8 }
            : { delay: 0.6, duration: 0.5, type: "spring" }
        }
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        className="relative"
        aria-label="Tap the heart"
      >
        <motion.div
          animate={{ scale: [1, 1.15, 1] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <Heart
            size={120}
            className="drop-shadow-[0_0_30px_rgba(255,63,145,0.4)]"
            style={{ color: "#FF3F91", fill: "#FF3F91" }}
          />
        </motion.div>

        {/* Ripple rings */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute inset-0 rounded-full border-2"
            style={{ borderColor: "rgba(255,63,145,0.3)" }}
            animate={{ scale: [1, 2], opacity: [0.5, 0] }}
            transition={{
              duration: 2,
              repeat: Infinity,
              delay: i * 0.6,
            }}
          />
        ))}
      </motion.button>
    </motion.div>
  );
}
