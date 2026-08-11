import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Gift } from "lucide-react";

export default function Buildup({ onNext }) {
  const [opened, setOpened] = useState(false);

  const handleOpen = () => {
    setOpened(true);
    setTimeout(onNext, 1500);
  };

  return (
    <motion.div
      key="buildup"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 1.1 }}
      transition={{ duration: 0.8 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="max-w-md space-y-4"
      >
        <p className="font-display text-2xl" style={{ color: "#FFF7FA" }}>Wait...</p>

        <p className="font-body text-base" style={{ color: "#D8C8D8" }}>
          There's one last thing. ❤️
        </p>

        <div className="space-y-2 pt-4">
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1, duration: 0.8 }}
            className="font-body text-sm" style={{ color: "#A994A8" }}
          >
            You've answered the questions.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.5, duration: 0.8 }}
            className="font-body text-sm" style={{ color: "#A994A8" }}
          >
            You've found the heart.
          </motion.p>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 2, duration: 0.8 }}
            className="font-body text-sm" style={{ color: "#A994A8" }}
          >
            You've entered the secret password.
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          className="font-display text-lg pt-6" style={{ color: "#FFF7FA" }}
        >
          But...
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3.3, duration: 0.8 }}
          className="font-body text-sm" style={{ color: "#A994A8" }}
        >
          I still haven't told you
          <br />
          the most important thing.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 4.2, duration: 0.8 }}
          className="pt-8"
        >
          <AnimatePresence mode="wait">
            {!opened ? (
              <motion.button
                key="open-btn"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpen}
                className="inline-flex items-center gap-2 text-white px-8 py-3 rounded-full font-body font-medium"
                style={{ background: "linear-gradient(135deg, #FF3F91, #A72DE8)", boxShadow: "0 4px 20px rgba(255,63,145,0.3)" }}
              >
                <Gift size={20} />
                Open It
              </motion.button>
            ) : (
              <motion.div
                key="opening"
                initial={{ scale: 0 }}
                animate={{ scale: [0, 1.5, 0] }}
                transition={{ duration: 1.5 }}
                className="text-6xl"
              >
                ✨
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </motion.div>
    </motion.div>
  );
}
