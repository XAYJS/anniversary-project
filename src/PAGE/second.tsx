import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ConfettiExplosion from "react-confetti-explosion";
import { useNavigate } from "react-router-dom";

const NO_PHRASES = [
  "No 💔",
  "Are you sure? 🥺",
  "Really sure?? 😭",
  "Think again! 💕",
  "Last chance! 🧸",
  "Surely not? 🎀",
  "You might regret this! 😜",
  "Give it another thought! 💖",
  "Is that your final answer? 🌸",
  "You're breaking my heart 😿",
];

const confettiParams = {
  force: 0.85,
  duration: 4500,
  particleCount: 200,
  width: 1600,
  colors: ["#FF4D8D", "#FF85B3", "#FFB3D1", "#FFF0F5", "#FFD166"],
};

export const Second = () => {
  const [answer, setAnswer] = useState<boolean>(false);
  const [noCount, setNoCount] = useState<number>(0);
  const [noTransform, setNoTransform] = useState({ x: 0, y: 0 });
  const navigate = useNavigate();

  const handleMoveOn = () => {
    // Keep jumps safely inside mobile/iPad/desktop viewport bounds
    const maxX = Math.min(220, window.innerWidth * 0.32);
    const maxY = Math.min(160, window.innerHeight * 0.22);

    const randomX = Math.floor(Math.random() * (maxX * 2) - maxX);
    const randomY = Math.floor(Math.random() * (maxY * 2) - maxY);

    setNoTransform({ x: randomX, y: randomY });
    setNoCount((prev) => prev + 1);
  };

  const handleYes = () => {
    setAnswer(true);
    setTimeout(() => {
      navigate("/third");
    }, 5000);
  };

  // Yes button grows slightly each time "No" runs away (capped so it never breaks layout)
  const yesScale = Math.min(1 + noCount * 0.08, 1.55);
  const noText = NO_PHRASES[noCount % NO_PHRASES.length];

  return (
    <div className="relative w-full min-h-dvh flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-pink-200 via-rose-300 to-pink-400 select-none px-4">
      
      {/* Cute Soft Floating Pastel Glows */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-rose-200/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-60 h-60 bg-pink-100/50 rounded-full blur-2xl pointer-events-none" />

      {/* Ambient Floating Hearts */}
      <FloatingHearts />

      {/* Confetti when clicking Yes */}
      {answer && (
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
          <ConfettiExplosion {...confettiParams} />
        </div>
      )}

      <AnimatePresence mode="wait">
        {answer ? (
          /* CELEBRATION STATE */
          <motion.div
            key="yes-card"
            initial={{ scale: 0.8, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            transition={{ type: "spring", stiffness: 150, damping: 14 }}
            className="relative z-20 max-w-lg w-full mx-auto p-7 sm:p-10 rounded-[2.5rem] bg-white/90 backdrop-blur-md border-4 border-white shadow-[0_20px_50px_rgba(225,29,72,0.25)] text-center flex flex-col items-center"
          >
            <div className="rounded-3xl overflow-hidden border-4 border-pink-200 shadow-md bg-pink-50">
              <img
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2U1dTZqM2c0c3ZpZWFxYWkyYzJzbnJkemt6YWwwdzF3a3Q1MG5rYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KmxmoHUGPDjfQXqGgv/giphy.gif"
                alt="Happy Love GIF"
                className="w-72 sm:w-96 h-auto object-cover"
              />
            </div>

            <motion.h2
              animate={{ scale: [1, 1.05, 1] }}
              transition={{ duration: 1.4, repeat: Infinity }}
              className="mt-6 text-3xl sm:text-4xl font-black text-rose-600"
            >
              Yay!! I knew it! 💖
            </motion.h2>

            <p className="mt-2 text-pink-500 font-bold text-base sm:text-lg">
              I love you so much too! 🥰✨
            </p>

            {/* Smooth 5-second countdown progress bar */}
            <div className="w-full max-w-xs h-2 bg-pink-100 rounded-full overflow-hidden mt-6 border border-pink-200">
              <motion.div
                initial={{ width: "0%" }}
                animate={{ width: "100%" }}
                transition={{ duration: 5, ease: "linear" }}
                className="h-full bg-gradient-to-r from-pink-400 to-rose-500 rounded-full"
              />
            </div>
            <span className="mt-2 text-xs font-semibold text-rose-400">
              Taking you to our next surprise...
            </span>
          </motion.div>
        ) : (
          /* QUESTION STATE */
          <motion.div
            key="question-card"
            initial={{ scale: 0.85, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0 }}
            transition={{ type: "spring", stiffness: 140, damping: 15 }}
            className="relative z-20 max-w-lg w-full mx-auto p-7 sm:p-10 rounded-[2.5rem] bg-white/85 backdrop-blur-md border-4 border-white shadow-[0_20px_50px_rgba(225,29,72,0.25)] text-center flex flex-col items-center"
          >
            <span className="inline-block px-4 py-1 mb-4 rounded-full bg-pink-100 text-pink-600 text-xs sm:text-sm font-extrabold tracking-wider uppercase border border-pink-200">
              Important Question 💌
            </span>

            <div className="rounded-3xl overflow-hidden border-4 border-pink-200 shadow-md bg-pink-50">
              <img
                src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3NueXpqcWtwZHF4bm94bm94bm94bm94bm94bm94bm94JmVwPXYxX2dpZnNfc2VhcmNoJmN0PWc/6C9gvbueaPF8LGMHsQ/giphy.gif"
                alt="Cute Asking GIF"
                className="w-56 sm:w-64 h-auto object-cover"
              />
            </div>

            <h1 className="mt-6 text-4xl sm:text-5xl font-black text-rose-600 leading-tight drop-shadow-sm">
              Do you love me? 🥺
            </h1>

            {noCount > 0 && (
              <motion.p
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-2 text-sm font-bold text-pink-500"
              >
                Hehe, you can&apos;t catch the No button! 💕
              </motion.p>
            )}

            {/* Button Playground */}
            <div className="relative w-full min-h-[110px] mt-6 flex flex-wrap justify-center items-center gap-6">
              <motion.button
                type="button"
                onClick={handleYes}
                animate={{ scale: yesScale }}
                whileHover={{ scale: yesScale * 1.08 }}
                whileTap={{ scale: yesScale * 0.95 }}
                className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-rose-500 to-pink-500 text-white font-extrabold text-xl sm:text-2xl shadow-[0_10px_25px_rgba(244,63,94,0.4)] border-2 border-white cursor-pointer z-20 focus:outline-none"
              >
                Yes! 💖
              </motion.button>

              <motion.button
                type="button"
                animate={{ x: noTransform.x, y: noTransform.y }}
                transition={{
                  type: "spring",
                  stiffness: 350,
                  damping: 18,
                }}
                onMouseEnter={handleMoveOn}
                onClick={handleMoveOn}
                className="px-6 py-3 rounded-2xl bg-pink-100 hover:bg-pink-200 text-rose-600 font-bold text-lg sm:text-xl border-2 border-pink-300 shadow-md cursor-pointer z-30 whitespace-nowrap focus:outline-none"
              >
                {noText}
              </motion.button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* --- SUBTLE FLOATING HEARTS BACKGROUND --- */
const FloatingHearts = () => {
  const hearts = useMemo(() => {
    const emojis = ["💖", "💕", "🌸", "💗", "✨"];
    return Array.from({ length: 20 }).map((_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: `${Math.random() * 94}vw`,
      size: Math.random() * 12 + 16,
      duration: Math.random() * 4 + 6,
      delay: Math.random() * 4,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((heart) => (
        <motion.div
          key={heart.id}
          initial={{ y: "105vh", opacity: 0 }}
          animate={{
            y: "-10vh",
            opacity: [0, 0.85, 0.85, 0],
          }}
          transition={{
            duration: heart.duration,
            repeat: Infinity,
            delay: heart.delay,
            ease: "linear",
          }}
          style={{
            left: heart.left,
            fontSize: `${heart.size}px`,
          }}
          className="absolute"
        >
          {heart.emoji}
        </motion.div>
      ))}
    </div>
  );
};