import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import Welcome from "./components/Welcome";
import ArrowScreen from "./components/ArrowScreen";
import HeartScreen from "./components/HeartScreen";
import PasswordScreen from "./components/PasswordScreen";
import Questions from "./components/Questions";
import Compliments from "./components/Compliments";
import Memories from "./components/Memories";
import Buildup from "./components/Buildup";
import FinalWish from "./components/FinalWish";

function App() {
  const [step, setStep] = useState(0);

  const next = () => setStep((s) => s + 1);

  const steps = [
    <Welcome onNext={next} />,
    <ArrowScreen onNext={next} />,
    <HeartScreen onNext={next} />,
    <PasswordScreen onNext={next} />,
    <Questions onNext={next} />,
    <Compliments onNext={next} />,
    <Memories onNext={next} />,
    <Buildup onNext={next} />,
    <FinalWish />,
  ];

  return (
    <div className="min-h-screen w-full" style={{ background: "#100817" }}>
      <AnimatePresence mode="wait">
        {steps[step]}
      </AnimatePresence>
    </div>
  );
}

export default App;
