import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import ConfettiExplosion from "react-confetti-explosion";
import { useNavigate } from "react-router-dom";

interface RainItem {
  id: string;
  type: "gift" | "rose";
  emoji: string;
  isFake: boolean;
  fakeMessage?: string;
  left: string;
  duration: number;
  delay: number;
  sway: number;
}

interface InteractiveGiftRainProps {
  onFakeGift: (message: string) => void;
}

const confettiParams = {
  force: 0.85,
  duration: 4500,
  particleCount: 220,
  width: 1600,
  colors: ["#FF4D8D", "#FF85B3", "#FFB3D1", "#FFF0F5", "#FFD166"],
};

const FAKE_GIFT_MESSAGES = [
  "Hehe, fake gift! Try another one~ 😜",
  "Oops! Only hugs and kisses inside 😘",
  "Not this gift, cutie! Keep looking 🎀",
  "Fake present alert! Catch another one 💖",
];

export const First = () => {
  const [opened, setOpened] = useState<boolean>(false);
  const [exploding, setExploding] = useState<boolean>(false);
  const [fakeToast, setFakeToast] = useState<string | null>(null);

  const handleOpen = () => {
    if (opened) return;
    setOpened(true);
    setExploding(true);

    setTimeout(() => {
      setExploding(false);
    }, confettiParams.duration);
  };

  const handleFakeGift = (message: string) => {
    setFakeToast(message);
    setTimeout(() => {
      setFakeToast((prev) => (prev === message ? null : prev));
    }, 2200);
  };

  return (
    <div className="relative w-full min-h-dvh flex flex-col justify-center items-center overflow-hidden bg-gradient-to-br from-pink-200 via-rose-300 to-pink-400 select-none px-4">
      
      {/* Cute Soft Floating Pastel Clouds / Glows */}
      <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/40 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-rose-200/60 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-60 h-60 bg-pink-100/50 rounded-full blur-2xl pointer-events-none" />

      {/* Confetti Explosion */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
        {exploding && <ConfettiExplosion {...confettiParams} />}
      </div>

      {/* Cute Fake Gift Prank Message */}
      <AnimatePresence>
        {fakeToast && (
          <motion.div
            key={fakeToast}
            initial={{ y: -30, opacity: 0, scale: 0.9 }}
            animate={{ y: 0, opacity: 1, scale: 1 }}
            exit={{ y: -20, opacity: 0, scale: 0.9 }}
            className="fixed top-6 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-white/95 text-rose-600 font-bold text-sm sm:text-base shadow-lg border-2 border-pink-300 whitespace-nowrap"
          >
            {fakeToast}
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence mode="wait">
        {!opened ? (
          /* STAGE 1: CUTE MYSTERY GIFT */
          <motion.div
            key="gift-stage"
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{
              scale: 1.4,
              opacity: 0,
              transition: { duration: 0.5, ease: "easeInOut" },
            }}
            className="flex flex-col items-center z-20"
          >
            <motion.button
              onClick={handleOpen}
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              animate={{
                y: [0, -14, 0],
                rotate: [0, -6, 6, -6, 0],
              }}
              transition={{
                duration: 2.4,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="relative group cursor-pointer focus:outline-none p-6 rounded-full bg-white/40 backdrop-blur-sm border-2 border-white/70 shadow-[0_15px_35px_rgba(244,63,94,0.25)]"
              aria-label="Open Anniversary Gift"
            >
              <span className="relative text-8xl sm:text-9xl block drop-shadow-md">
                🎁
              </span>
            </motion.button>

            <motion.div
              animate={{ y: [0, -4, 0] }}
              transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
              className="mt-6 px-5 py-2 rounded-full bg-white/75 backdrop-blur-sm shadow-sm border border-pink-200"
            >
              <p className="text-rose-600 text-sm sm:text-base font-bold tracking-wide">
                ✨ Tap the gift to open! ✨
              </p>
            </motion.div>
          </motion.div>
        ) : (
          /* STAGE 2: CUTE LOVE CELEBRATION */
          <motion.div
            key="celebration-stage"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6 }}
            className="relative w-full h-full flex flex-col items-center justify-center z-10"
          >
            {/* Cute Background Rain (Hearts, Flowers, Sparkles) */}
            <CuteLoveRain />

            {/* Interactive Falling Gifts (Real + 4 Fake) & Clickable Roses */}
            <InteractiveGiftRain onFakeGift={handleFakeGift} />

            {/* Cute Milky-White Frosted Card (Super Clear Text!) */}
            <motion.div
              initial={{ scale: 0.8, y: 30, opacity: 0 }}
              animate={{ scale: 1, y: 0, opacity: 1 }}
              transition={{
                type: "spring",
                stiffness: 140,
                damping: 14,
                delay: 0.1,
              }}
              className="relative z-20 max-w-lg w-full mx-auto p-8 sm:p-11 rounded-[2.5rem] bg-white/85 backdrop-blur-md border-4 border-white shadow-[0_20px_50px_rgba(225,29,72,0.25)] text-center"
            >
              {/* Cute Top Floating Ribbon/Hearts */}
              <div className="flex justify-center gap-2 text-2xl sm:text-3xl mb-3">
                <span>🧸</span>
                <span>💌</span>
                <span>🎀</span>
              </div>

              <span className="inline-block px-4 py-1 mb-4 rounded-full bg-pink-100 text-pink-600 text-xs sm:text-sm font-extrabold tracking-wider uppercase border border-pink-200">
                4 Years Together
              </span>

              {/* Solid High-Contrast Text */}
              <h1 className="text-3xl sm:text-5xl font-black text-rose-600 leading-tight drop-shadow-sm">
                Happy Anniversary <br />
                <span className="text-pink-500">4 Years</span>
              </h1>

              <div className="mt-3 text-2xl sm:text-4xl font-extrabold text-rose-500 flex items-center justify-center gap-2">
                <span>My Love</span>
                <motion.span
                  animate={{ scale: [1, 1.3, 1], rotate: [0, 10, -10, 0] }}
                  transition={{ duration: 1.2, repeat: Infinity }}
                  className="inline-block"
                >
                  💖
                </motion.span>
              </div>

              <div className="w-20 h-1 rounded-full bg-pink-200 mx-auto my-6" />

              <div className="text-rose-700/90 text-xs sm:text-sm font-semibold bg-pink-50/90 py-3 px-4 rounded-2xl border border-pink-200/80 space-y-1">
                <p>
                  Tap a falling <span className="text-lg inline-block animate-bounce">🎁</span> for the next surprise (4 are fake!)
                </p>
                <p>
                  Tap a <span className="text-lg inline-block">🌹</span> to visit another page!
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* --- CUTE FLOATING HEARTS & FLOWERS --- */
const CuteLoveRain = () => {
  const items = useMemo(() => {
    const emojis = ["💖", "🌸", "💕", "🌷", "✨", "🍓", "💗"];
    return Array.from({ length: 32 }).map((_, i) => ({
      id: i,
      emoji: emojis[i % emojis.length],
      left: `${Math.random() * 96}vw`,
      size: Math.random() * 14 + 18,
      duration: Math.random() * 4 + 5,
      delay: Math.random() * 4,
      sway: Math.random() * 40 - 20,
    }));
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-10">
      {items.map((item) => (
        <motion.div
          key={item.id}
          initial={{ y: "-10vh", x: 0, opacity: 0, rotate: 0 }}
          animate={{
            y: "110vh",
            x: [0, item.sway, 0],
            opacity: [0, 1, 1, 0],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "linear",
          }}
          style={{
            left: item.left,
            fontSize: `${item.size}px`,
          }}
          className="absolute drop-shadow-sm"
        >
          {item.emoji}
        </motion.div>
      ))}
    </div>
  );
};

/* --- INTERACTIVE FALLING GIFTS (REAL + 4 FAKE) & CLICKABLE ROSES --- */
const InteractiveGiftRain = ({ onFakeGift }: InteractiveGiftRainProps) => {
  const navigate = useNavigate();

  const items = useMemo<RainItem[]>(() => {
    // 14 total gifts: first 4 are fake, remaining 10 navigate to /second
    const gifts: RainItem[] = Array.from({ length: 14 }).map((_, i) => ({
      id: `gift-${i}`,
      type: "gift",
      emoji: "🎁",
      isFake: i < 4,
      fakeMessage: FAKE_GIFT_MESSAGES[i % FAKE_GIFT_MESSAGES.length],
      left: `${5 + i * 6.5}vw`,
      duration: Math.random() * 3 + 5.5,
      delay: Math.random() * 4,
      sway: Math.random() * 30 - 15,
    }));

    // 10 clickable roses -> navigate to /rose
    const roses: RainItem[] = Array.from({ length: 10 }).map((_, i) => ({
      id: `rose-${i}`,
      type: "rose",
      emoji: "🌹",
      isFake: false,
      left: `${8 + i * 8.5}vw`,
      duration: Math.random() * 3 + 6,
      delay: Math.random() * 4,
      sway: Math.random() * 30 - 15,
    }));

    return [...gifts, ...roses];
  }, []);

  const handleItemClick = (item: RainItem) => {
    if (item.type === "rose") {
      navigate("/rose");
      return;
    }

    if (item.isFake && item.fakeMessage) {
      onFakeGift(item.fakeMessage);
      return;
    }

    navigate("/second");
  };

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-30">
      {items.map((item: RainItem) => (
        <motion.button
          key={item.id}
          type="button"
          onClick={() => handleItemClick(item)}
          whileHover={{ scale: 1.35 }}
          whileTap={{ scale: 0.9 }}
          initial={{ y: "-12vh", opacity: 0 }}
          animate={{
            y: "112vh",
            x: [0, item.sway, 0],
            opacity: [0, 1, 1, 0],
            rotate: [-12, 12, -12],
          }}
          transition={{
            duration: item.duration,
            repeat: Infinity,
            delay: item.delay,
            ease: "linear",
          }}
          style={{ left: item.left }}
          className="absolute pointer-events-auto cursor-pointer text-3xl sm:text-4xl p-2 drop-shadow-[0_4px_10px_rgba(244,63,94,0.45)] focus:outline-none"
          title={item.type === "rose" ? "Visit rose page!" : "Open next surprise!"}
        >
          {item.emoji}
        </motion.button>
      ))}
    </div>
  );
};