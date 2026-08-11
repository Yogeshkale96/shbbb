import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight } from "lucide-react";

const QUESTIONS = [
  {
    question: "Who is the cutest person in this room?",
    options: [
      { label: "Me 😎", response: "Bold choice... but we both know the truth 😉" },
      { label: "Obviously you ❤️", response: "Correct answer. You're learning 😌❤️" },
      { label: "My answer is confidential 🤫", response: "Smart. But I already know what you're thinking 😏" },
    ],
  },
  {
    question: "What's more beautiful?",
    options: [
      { label: "🌅 Sunset", response: "Pretty... but not the most beautiful thing I know." },
      { label: "🌸 Flowers", response: "Lovely... but still not even close." },
      { label: "✨ Your smile", response: "Correct answer. Obviously. 😌❤️" },
    ],
  },
  {
    question: "If I had to choose one thing about you...",
    options: [
      { label: "Your smile 😊", response: "A great choice... but there's more." },
      { label: "Your eyes 👀", response: "Mesmerizing... but not the only thing." },
      { label: "Your personality ❤️", response: "Beautiful... but wait." },
      { label: "Everything 😏", response: "Okay, I was going to choose one... but apparently everything is the correct answer. 😉" },
    ],
  },
];

export default function Questions({ onNext }) {
  const [currentQ, setCurrentQ] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResponse, setShowResponse] = useState(false);

  const handleSelect = (index) => {
    setSelected(index);
    setShowResponse(true);
  };

  const handleNext = () => {
    if (currentQ < QUESTIONS.length - 1) {
      setCurrentQ(currentQ + 1);
      setSelected(null);
      setShowResponse(false);
    } else {
      onNext();
    }
  };

  const q = QUESTIONS[currentQ];

  return (
    <motion.div
      key="questions"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0, x: 50 }}
      transition={{ duration: 0.6 }}
      className="min-h-screen flex flex-col items-center justify-center px-6 text-center"
    >
      <motion.div
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8 }}
        className="glass rounded-3xl px-8 py-10 md:px-12 md:py-14 max-w-lg w-full"
      >
        {/* Progress dots */}
        <div className="flex justify-center gap-2 mb-8">
          {QUESTIONS.map((_, i) => (
            <div
              key={i}
              className={`h-2 rounded-full transition-all duration-300 ${
                i === currentQ
                  ? "w-8"
                  : i < currentQ
                  ? "w-2"
                  : "w-2"
              }`}
              style={{
                background: i === currentQ ? "#FF3F91" : i < currentQ ? "rgba(255,63,145,0.4)" : "rgba(69,38,79,0.5)",
              }}
            />
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentQ}
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -30 }}
            transition={{ duration: 0.4 }}
          >
            <p className="font-body text-xs mb-4" style={{ color: "#A994A8" }}>
              Question {currentQ + 1} of {QUESTIONS.length}
            </p>

            <h2 className="font-display text-lg md:text-xl mb-8 leading-relaxed" style={{ color: "#FFF7FA" }}>
              {q.question}
            </h2>

            <div className="space-y-3">
              {q.options.map((opt, i) => (
                <motion.button
                  key={i}
                  whileHover={{ scale: selected === null ? 1.02 : 1 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => selected === null && handleSelect(i)}
                  disabled={selected !== null}
                  className={`w-full px-4 py-3 rounded-xl font-body text-sm md:text-base border transition-all duration-300`}
                  style={
                    selected === i
                      ? { background: "linear-gradient(135deg, rgba(255,63,145,0.25), rgba(167,45,232,0.25))", borderColor: "rgba(255,63,145,0.5)", color: "#FFF7FA" }
                      : selected !== null
                      ? { background: "rgba(26,11,36,0.3)", borderColor: "rgba(69,38,79,0.3)", color: "rgba(169,148,168,0.4)" }
                      : { background: "rgba(26,11,36,0.3)", borderColor: "#45264F", color: "#D8C8D8" }
                  }
                >
                  {opt.label}
                </motion.button>
              ))}
            </div>

            <AnimatePresence>
              {showResponse && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6"
                >
                  <p className="font-body text-sm italic mb-4" style={{ color: "#FF8FBE" }}>
                    {q.options[selected].response}
                  </p>
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleNext}
                    className="inline-flex items-center gap-2 text-white px-6 py-2.5 rounded-full font-body text-sm font-medium"
                    style={{ background: "linear-gradient(135deg, #FF3F91, #A72DE8)" }}
                  >
                    {currentQ < QUESTIONS.length - 1 ? "Next" : "Continue"}
                    <ArrowRight size={16} />
                  </motion.button>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </AnimatePresence>
      </motion.div>
    </motion.div>
  );
}
