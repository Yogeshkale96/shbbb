import { motion } from "framer-motion";
import { ArrowRight, Sparkles, Star } from "lucide-react";

export default function ArrowScreen({ onNext }) {
  return (
    <motion.div
      key="arrow"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: -50 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden"
    >
      {/* Floating glowing orbs */}
      <motion.div
        className="absolute w-64 h-64 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,63,145,0.15), transparent)", top: "15%", left: "10%" }}
        animate={{ x: [0, 30, 0], y: [0, -20, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(167,45,232,0.12), transparent)", bottom: "10%", right: "5%" }}
        animate={{ x: [0, -25, 0], y: [0, 25, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />

      {/* Twinkling stars */}
      {[...Array(12)].map((_, i) => (
        <motion.div
          key={`star-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{ scale: [0, 1, 0], opacity: [0, 0.7, 0], rotate: [0, 180] }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          <Star size={8 + Math.random() * 10} style={{ color: "rgba(255,200,87,0.4)", fill: "rgba(255,200,87,0.15)" }} />
        </motion.div>
      ))}

      {/* Glowing dotted path */}
      <div className="relative flex flex-col items-center mb-8">
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="w-2 h-2 rounded-full mb-3"
            style={{ background: "rgba(255,63,145,0.4)" }}
            animate={{ opacity: [0.2, 0.8, 0.2], scale: [0.8, 1.2, 0.8] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.2,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>

      {/* Mystery card */}
      <motion.div
        initial={{ y: 30, opacity: 0, scale: 0.9 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ delay: 0.3, duration: 0.8, type: "spring", bounce: 0.4 }}
        className="glass rounded-3xl px-8 py-10 md:px-12 md:py-12 max-w-md relative z-10"
      >
        {/* Floating sparkle icons */}
        <motion.div
          animate={{ y: [0, -8, 0], rotate: [0, 10, 0] }}
          transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center gap-3 mb-6"
        >
          <Sparkles size={18} style={{ color: "rgba(255,143,190,0.5)" }} />
          <Sparkles size={24} style={{ color: "rgba(255,63,145,0.7)" }} />
          <Sparkles size={18} style={{ color: "rgba(255,143,190,0.5)" }} />
        </motion.div>

        <motion.h2
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="font-display text-lg md:text-xl mb-3 leading-relaxed"
          style={{ color: "#FFF7FA" }}
        >
          There is something
          <br />
          waiting for you...
        </motion.h2>

        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          className="font-body text-xs md:text-sm mb-2 italic"
          style={{ color: "#A994A8" }}
        >
          Something I've been meaning to show you.
        </motion.p>

        <motion.p
          initial={{ y: 15, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="font-script text-lg md:text-xl mb-8"
          style={{ color: "#FF8FBE" }}
        >
          Are you curious yet? ~
        </motion.p>

        {/* Glowing arrow button */}
        <motion.button
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onNext}
          className="relative inline-flex items-center justify-center gap-2 text-white px-8 py-3 rounded-full font-body text-sm font-medium backdrop-blur-sm"
          style={{ background: "linear-gradient(135deg, rgba(255,63,145,0.15), rgba(167,45,232,0.15))", border: "1px solid rgba(255,63,145,0.3)", boxShadow: "0 4px 20px rgba(255,63,145,0.15)" }}
          aria-label="Continue"
        >
          <span>Continue the journey</span>
          <motion.div
            animate={{ x: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity }}
          >
            <ArrowRight size={20} style={{ color: "#FF3F91" }} />
          </motion.div>
        </motion.button>
      </motion.div>

      {/* Glowing dots below card */}
      <div className="relative flex flex-col items-center mt-8">
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="w-1.5 h-1.5 rounded-full mb-2"
            style={{ background: "rgba(167,45,232,0.3)" }}
            animate={{ opacity: [0.1, 0.6, 0.1], scale: [0.6, 1, 0.6] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.3,
              ease: "easeInOut",
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
