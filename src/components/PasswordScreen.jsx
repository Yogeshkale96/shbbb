import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Lock, Check, X } from "lucide-react";

const CORRECT_PASSWORDS = ["12082002", "120802"];

export default function PasswordScreen({ onNext }) {
  const [password, setPassword] = useState("");
  const [status, setStatus] = useState("idle"); // idle | correct | wrong
  const [showHint, setShowHint] = useState(false);

  const handleChange = (e) => {
    let digits = e.target.value.replace(/\D/g, "").slice(0, 6);
    let formatted = digits;
    if (digits.length > 2) formatted = digits.slice(0, 2) + "/" + digits.slice(2);
    if (digits.length > 4) formatted = digits.slice(0, 2) + "/" + digits.slice(2, 4) + "/" + digits.slice(4);
    setPassword(formatted);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const raw = password.replace(/\//g, "");
    if (CORRECT_PASSWORDS.includes(raw)) {
      setStatus("correct");
      setTimeout(onNext, 2000);
    } else {
      setStatus("wrong");
      setTimeout(() => setStatus("idle"), 2500);
    }
  };

  return (
    <motion.div
      key="password"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="glass rounded-3xl px-8 py-10 md:px-12 md:py-14 max-w-md w-full"
      >
        <motion.div
          animate={{ rotate: [0, -5, 5, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="inline-flex items-center justify-center mb-6"
        >
          <Lock size={40} style={{ color: "#FF3F91" }} />
        </motion.div>

        <h2 className="font-display text-xl md:text-2xl gradient-text mb-2">
          ONE LITTLE SECRET
        </h2>

        <p className="font-body text-sm md:text-base mb-8 leading-relaxed" style={{ color: "#D8C8D8" }}>
          What's the date that made
          <br />
          the world a little more beautiful?
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <input
            type="text"
            value={password}
            onChange={handleChange}
            placeholder="DD / MM / YY"
            maxLength={8}
            disabled={status === "correct"}
            className="w-full rounded-xl px-4 py-3 text-center text-lg font-body tracking-widest focus:outline-none transition-colors placeholder:text-[#A994A8]/40"
            style={{ background: "rgba(26,11,36,0.5)", border: "1px solid #45264F", color: "#FFF7FA" }}
            autoFocus
          />

          <motion.button
            type="submit"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            disabled={status === "correct" || !password}
            className="w-full text-white py-3 rounded-xl font-body font-medium disabled:opacity-50 transition-opacity"
            style={{ background: "linear-gradient(135deg, #FF3F91, #A72DE8)" }}
          >
            Enter
          </motion.button>
        </form>

        <button
          onClick={() => setShowHint(!showHint)}
          className="mt-4 text-xs transition-colors"
          style={{ color: "#A994A8" }}
        >
          💡 Hint
        </button>

        <AnimatePresence>
          {showHint && (
            <motion.p
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="font-body text-xs italic mt-2"
              style={{ color: "#A994A8" }}
            >
              Don't worry... you already know it 😉
            </motion.p>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          {status === "correct" && (
            <motion.div
              key="correct"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex flex-col items-center gap-2"
            >
              <Check size={32} className="text-green-400" />
              <p className="font-body text-sm text-green-400">
                I knew you'd remember that 😉
              </p>
            </motion.div>
          )}

          {status === "wrong" && (
            <motion.div
              key="wrong"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="mt-6 flex flex-col items-center gap-2"
            >
              <X size={32} className="text-red-400" />
              <p className="font-body text-sm text-red-400">
                Hmm... 🤨 Are you sure?
              </p>
              <p className="font-body text-xs" style={{ color: "#A994A8" }}>
                Think about the most important date.
              </p>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
