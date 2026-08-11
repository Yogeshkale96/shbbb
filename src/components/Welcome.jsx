import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Heart } from "lucide-react";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.4,
    },
  },
};

const item = {
  hidden: { y: 20, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: "easeOut" } },
};

export default function Welcome({ onNext }) {
  return (
    <motion.div
      key="welcome"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center relative overflow-hidden"
    >
      {/* Animated gradient orbs */}
      <motion.div
        className="absolute w-72 h-72 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,63,145,0.2), transparent)" }}
        animate={{ x: [0, 40, 0], y: [0, -30, 0], scale: [1, 1.2, 1] }}
        transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        className="absolute w-96 h-96 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(167,45,232,0.15), transparent)", right: "-5%", top: "10%" }}
        animate={{ x: [0, -50, 0], y: [0, 40, 0], scale: [1, 1.15, 1] }}
        transition={{ duration: 10, repeat: Infinity, ease: "easeInOut", delay: 1 }}
      />
      <motion.div
        className="absolute w-80 h-80 rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,143,190,0.1), transparent)", left: "-5%", bottom: "5%" }}
        animate={{ x: [0, 30, 0], y: [0, -40, 0], scale: [1, 1.3, 1] }}
        transition={{ duration: 12, repeat: Infinity, ease: "easeInOut", delay: 2 }}
      />

      {/* Floating petals */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`petal-${i}`}
          className="absolute"
          style={{ left: `${Math.random() * 100}%` }}
          initial={{ y: "110vh", rotate: 0, opacity: 0 }}
          animate={{
            y: "-10vh",
            rotate: [0, 180, 360],
            opacity: [0, 0.7, 0],
          }}
          transition={{
            duration: 6 + Math.random() * 6,
            repeat: Infinity,
            delay: Math.random() * 5,
            ease: "linear",
          }}
        >
          <span className="text-lg" style={{ filter: "blur(0.5px)" }}>
            {["🌸", "🌺", "💮", "🌷"][i % 4]}
          </span>
        </motion.div>
      ))}

      {/* Twinkling sparkles */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={`spark-${i}`}
          className="absolute"
          style={{
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
          }}
          animate={{ scale: [0, 1, 0], opacity: [0, 0.8, 0] }}
          transition={{
            duration: 2 + Math.random() * 2,
            repeat: Infinity,
            delay: Math.random() * 3,
          }}
        >
          <Sparkles size={10 + Math.random() * 14} className="text-[#FFC857]/40" />
        </motion.div>
      ))}

      <motion.div
        variants={container}
        initial="hidden"
        animate="show"
        className="glass rounded-3xl px-8 py-12 md:px-16 md:py-14 max-w-2xl relative z-10"
      >
        {/* Heart Flower */}
        <motion.div variants={item} className="mb-6 flex items-center justify-center">
          <div className="relative" style={{ width: 140, height: 140 }}>
            {/* Petal hearts arranged in a circle */}
            {[...Array(8)].map((_, i) => {
              const angle = (i * 45) * (Math.PI / 180);
              const radius = 48;
              const x = Math.cos(angle) * radius;
              const y = Math.sin(angle) * radius;
              const colors = [
                "fill-[#FF3F91]/80 text-[#FF3F91]",
                "fill-[#A72DE8]/80 text-[#A72DE8]",
                "fill-[#FF8FBE]/80 text-[#FF8FBE]",
                "fill-[#FFB6D5]/80 text-[#FFB6D5]",
              ];
              return (
                <motion.div
                  key={i}
                  className="absolute top-1/2 left-1/2"
                  style={{ x, y }}
                  initial={{ scale: 0, opacity: 0, rotate: -180 }}
                  animate={{ scale: 1, opacity: 1, rotate: 0 }}
                  transition={{
                    delay: 0.5 + i * 0.08,
                    duration: 0.6,
                    type: "spring",
                    bounce: 0.6,
                  }}
                >
                  <motion.div
                    animate={{
                      scale: [1, 1.15, 1],
                      rotate: [0, 5, -5, 0],
                    }}
                    transition={{
                      duration: 2 + i * 0.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                      delay: i * 0.1,
                    }}
                  >
                    <Heart
                      size={26}
                      className={`${colors[i % colors.length]} drop-shadow-[0_0_8px_rgba(255,63,145,0.35)]`}
                      style={{
                        marginLeft: -13,
                        marginTop: -13,
                      }}
                    />
                  </motion.div>
                </motion.div>
              );
            })}

            {/* Center heart */}
            <motion.div
              className="absolute top-1/2 left-1/2 z-10"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 1.2, duration: 0.5, type: "spring", bounce: 0.5 }}
            >
              <motion.div
                animate={{ scale: [1, 1.25, 1] }}
                transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
              >
                <Heart
                  size={36}
                  className="fill-[#FF3F91] text-[#FF3F91] drop-shadow-[0_0_20px_rgba(255,63,145,0.5)]"
                  style={{
                    marginLeft: -18,
                    marginTop: -18,
                  }}
                />
              </motion.div>
            </motion.div>

            {/* Glow ring behind flower */}
            <motion.div
              className="absolute top-1/2 left-1/2 rounded-full"
              style={{
                width: 100,
                height: 100,
                marginLeft: -50,
                marginTop: -50,
                background: "radial-gradient(circle, rgba(255,63,145,0.2), transparent 70%)",
              }}
              animate={{ scale: [1, 1.3, 1], opacity: [0.4, 0.7, 0.4] }}
              transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
            />
          </div>
        </motion.div>

        <motion.div variants={item} className="mb-2">
          <p className="font-script text-xl md:text-2xl" style={{ color: "#FF8FBE" }}>
            There's a little something
          </p>
          <p className="font-script text-xl md:text-2xl" style={{ color: "#FF8FBE" }}>
            waiting for you...
          </p>
        </motion.div>

        <motion.div variants={item} className="mb-6 mt-4">
          <div className="h-px w-24 mx-auto" style={{ background: "linear-gradient(to right, transparent, #7E3D68, transparent)" }} />
        </motion.div>

        {/* Intro lines */}
        <motion.div variants={item} className="mb-8 space-y-1.5">
          {[
            "A secret I've been keeping...",
            "A few things I've wanted to say...",
            "Some memories worth revisiting...",
          ].map((line, i) => (
            <motion.p
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.8 + i * 0.2, duration: 0.6 }}
              className="font-body text-xs md:text-sm italic"
              style={{ color: "#D8C8D8" }}
            >
              {line}
            </motion.p>
          ))}
          <motion.p
            initial={{ x: -20, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ delay: 1.4, duration: 0.6 }}
            className="font-body text-xs md:text-sm italic"
            style={{ color: "#FF8FBE" }}
          >
            And a surprise I hope makes you smile. 💗
          </motion.p>
        </motion.div>

        {/* Journey includes list */}
        <motion.p
          variants={item}
          className="font-body text-[10px] md:text-xs mb-4 uppercase tracking-widest"
          style={{ color: "#A994A8" }}
        >
          Your birthday journey includes
        </motion.p>

        <motion.ul
          variants={item}
          className="font-body text-xs md:text-sm space-y-2 mb-8 text-left mx-auto max-w-xs"
          style={{ color: "#D8C8D8" }}
        >
          {[
            { icon: "🎂", text: "A little birthday magic" },
            { icon: "🎁", text: "And something waiting at the end" },
          ].map((entry, i) => (
            <motion.li
              key={i}
              initial={{ x: -20, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 1.6 + i * 0.15, duration: 0.5 }}
              className="flex items-center gap-3"
            >
              <span className="text-sm">{entry.icon}</span>
              <span className="text-xs md:text-sm" style={{ color: "#D8C8D8" }}>{entry.text}</span>
            </motion.li>
          ))}
        </motion.ul>

        <motion.div variants={item} className="flex flex-col items-center gap-3">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onNext}
            className="font-body text-white px-8 py-3 rounded-full font-medium text-sm inline-flex items-center gap-2 relative overflow-hidden"
            style={{ background: "linear-gradient(135deg, #FF3F91, #A72DE8)", boxShadow: "0 4px 20px rgba(255,63,145,0.35)" }}
          >
            <motion.span
              className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent"
              animate={{ x: ["-100%", "200%"] }}
              transition={{ duration: 2.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <span className="relative z-10">Ready to see what's inside?</span>
            <ArrowRight size={18} className="relative z-10" />
          </motion.button>

          <motion.div
            animate={{ scale: [1, 1.2, 1] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="flex items-center gap-1.5"
          >
            <Heart size={12} style={{ color: "#FF8FBE", fill: "#FF8FBE", opacity: 0.5 }} />
            <span className="text-xs" style={{ color: "#A994A8" }}>made with love</span>
          </motion.div>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
