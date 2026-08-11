import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import { Heart, Sparkles } from "lucide-react";
import confetti from "canvas-confetti";

const BIRTHDAY_NAME = "Shravani";

export default function FinalWish() {
  const [showFinalNote, setShowFinalNote] = useState(false);

  useEffect(() => {
    const fireConfetti = () => {
      const colors = ["#FF3F91", "#A72DE8", "#FF8FBE", "#FFC857", "#FFB6D5"];
      confetti({
        particleCount: 80,
        spread: 70,
        origin: { y: 0.6 },
        colors,
      });
      setTimeout(() => {
        confetti({ particleCount: 50, angle: 60, spread: 55, origin: { x: 0 }, colors });
        confetti({ particleCount: 50, angle: 120, spread: 55, origin: { x: 1 }, colors });
      }, 300);
    };

    fireConfetti();
    const interval = setInterval(fireConfetti, 4000);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      key="final"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden py-12"
    >
      {/* Floating hearts background */}
      {[...Array(15)].map((_, i) => (
        <div
          key={i}
          className="absolute float-heart"
          style={{
            left: `${Math.random() * 100}%`,
            fontSize: `${12 + Math.random() * 20}px`,
            animationDuration: `${4 + Math.random() * 4}s`,
            animationDelay: `${Math.random() * 5}s`,
            color: "rgba(255,63,145,0.25)",
          }}
        >
          ❤
        </div>
      ))}

      {/* Sparkles */}
      {[...Array(8)].map((_, i) => (
        <motion.div
          key={`spark-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            color: "rgba(255,200,87,0.35)",
          }}
          animate={{
            scale: [0, 1, 0],
            rotate: [0, 180, 360],
            opacity: [0, 0.6, 0],
          }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          <Sparkles size={20 + Math.random() * 15} />
        </motion.div>
      ))}

      <motion.div
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8, type: "spring" }}
        className="relative z-10 max-w-lg"
      >
        <div className="text-6xl mb-4">🎂</div>

        <motion.h1
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="font-display text-3xl md:text-5xl font-bold gradient-text mb-2"
        >
          HAPPY BIRTHDAY
        </motion.h1>

        <motion.p
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.8 }}
          className="font-script text-3xl md:text-4xl mb-8"
          style={{ color: "#FF8FBE" }}
        >
          {BIRTHDAY_NAME} ❤️
        </motion.p>

        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="glass rounded-3xl px-8 py-8 space-y-4"
        >
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: "#FFF7FA" }}>
            Today isn't just another day...
          </p>
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: "#D8C8D8" }}>
            It's the day someone
            <br />
            very special came into this world.
          </p>
          <p className="font-body text-sm md:text-base leading-relaxed" style={{ color: "#FFF7FA" }}>
            May your smile stay this beautiful,
            <br />
            your dreams become reality,
            <br />
            and your life be filled with
            <br />
            happiness, love and unforgettable moments.
          </p>
          <p className="font-body text-sm md:text-base leading-relaxed pt-2" style={{ color: "#FFF7FA" }}>
            Keep smiling.
            <br />
            Keep shining.
            <br />
            And never stop being <span className="gradient-text font-semibold">YOU</span>. ❤️
          </p>
          <p className="font-script text-lg md:text-xl leading-relaxed pt-2" style={{ color: "#FF8FBE" }}>
            जैसे हो, वैसे ही रहो... लोग तुमसे प्यार करते हैं 💗
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2, duration: 0.8 }}
          className="mt-8 flex flex-col items-center gap-4"
        >
          <div className="flex items-center gap-2 text-2xl">
            <span>✨</span>
            <Heart size={24} style={{ color: "#FF3F91", fill: "#FF3F91" }} />
            <span>🎉</span>
          </div>

          {!showFinalNote ? (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setShowFinalNote(true)}
              className="font-body text-sm transition-colors underline underline-offset-4"
              style={{ color: "#A994A8" }}
            >
              One More Surprise →
            </motion.button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="glass rounded-2xl px-6 py-5 max-w-sm"
            >
              <p className="font-script text-xl mb-2" style={{ color: "#FF8FBE" }}>
                One last thing...
              </p>
              <p className="font-body text-xs leading-relaxed" style={{ color: "#D8C8D8" }}>
                Thank you for being you.
                <br />
                For every laugh, every moment,
                <br />
                and every memory.
                <br />
                <br />
                You make the world better
                <br />
                just by being in it. ❤️
              </p>
            </motion.div>
          )}
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
