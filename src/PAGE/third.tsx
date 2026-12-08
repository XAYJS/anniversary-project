import { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";

export const Third = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [rotate, setRotate] = useState<boolean>(false);

    const handleRotate = () => {
        if (rotate && isOpen) {
            setIsOpen(false);
            setTimeout(() => {
                setRotate(false);
            }, 650);
        } else {
            setRotate(!rotate);
        }
    };

    return (
        <div className="w-full min-h-dvh flex justify-center items-center bg-gradient-to-br from-pink-200 via-rose-300 to-pink-400 relative overflow-hidden flex-col gap-10 select-none">
            
            {/* Cute Soft Floating Glows */}
            <div className="absolute -top-20 -left-20 w-80 h-80 bg-white/40 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-20 -right-20 w-96 h-96 bg-rose-200/60 rounded-full blur-3xl pointer-events-none" />
            <FloatingLoveDecor />

            {/* ปุ่มกดเพื่อหมุน */}
            <button 
                className="px-7 py-3 bg-white text-rose-600 font-extrabold rounded-full text-xl shadow-[0_10px_25px_rgba(225,29,72,0.25)] border-2 border-pink-200 hover:scale-105 active:scale-95 transition-all z-50 absolute bottom-10 cursor-pointer"
                onClick={handleRotate}
            >
                {rotate ? " Turn Back" : "✨ Try it! ✨"}
            </button>

            {/* Container หลักที่ใช้ทำ 3D Effect */}
            <div style={{ perspective: 1200 }} className="z-20 mt-20">
                <motion.div 
                    className="relative w-[400px] h-64 cursor-pointer"
                    initial={false}
                    animate={{ rotateY: rotate ? 180 : 0 }}
                    transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    
                    {/* --- [หน้าซอง: ด้านที่เห็นคำว่า Dear...] --- */}
                    <div 
                        onClick={() => setRotate(true)}
                        className="absolute w-full h-full bg-gradient-to-br from-rose-400 via-pink-500 to-rose-500 rounded-2xl border-4 border-white shadow-[0_20px_45px_rgba(225,29,72,0.3)] flex flex-col items-center justify-center p-6"
                        style={{ backfaceVisibility: "hidden" }}
                    >
                        <div className="absolute top-3 left-4 text-xl">🌸</div>
                        <div className="absolute top-3 right-4 w-11 h-12 rounded-lg bg-white/90 border-2 border-dashed border-pink-300 flex flex-col items-center justify-center shadow-sm">
                            <span className="text-base leading-none">💌</span>
                            <span className="text-[8px] font-extrabold text-rose-500 uppercase mt-0.5">4 YRS</span>
                        </div>

                        <div className="px-6 py-4 rounded-2xl bg-white/95 backdrop-blur-sm border-2 border-pink-100 shadow-md text-center">
                            <p className="text-pink-500 text-base font-semibold italic">Special Delivery for</p>
                            <h2 className="text-3xl font-black text-rose-600 mt-1">Dear Berry ❤️</h2>
                        </div>

                        <div className="absolute bottom-3 left-4 text-xs font-bold text-white/90 tracking-wide">
                            With all my love ✨
                        </div>
                        <div className="absolute bottom-3 right-4 text-lg">🎀</div>
                    </div>

                    {/* --- [หลังซอง: ด้านที่มีจดหมาย] --- */}
                    <motion.div 
                        className="absolute w-full h-full bg-pink-300 rounded-b-2xl border-4 border-white shadow-[0_20px_45px_rgba(225,29,72,0.3)] flex items-center justify-center"
                        style={{ 
                            backfaceVisibility: "hidden", 
                            rotateY: 180
                        }}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {/* 1. ฝาซอง (Flap) */}
                        <motion.div 
                            initial={false}
                            animate={{ 
                                rotateX: isOpen ? 180 : 0,
                                zIndex: isOpen ? 5 : 40 
                            }}
                            transition={{ 
                                rotateX: { 
                                    duration: 0.45, 
                                    ease: [0.4, 0, 0.2, 1],
                                    delay: isOpen ? 0 : 0.4 
                                },
                                zIndex: { 
                                    delay: isOpen ? 0.22 : 0.4 
                                }
                            }}
                            style={{ transformOrigin: "top" }}
                            className="absolute top-0 left-0 w-0 h-0 
                                border-l-[196px] border-l-transparent 
                                border-r-[196px] border-r-transparent 
                                border-t-[146px] border-t-rose-500 
                                pointer-events-none"
                        />

                        {/* 2. Cute Heart Wax Seal */}
                        <AnimatePresence>
                            {!isOpen && (
                                <motion.div
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ 
                                        scale: [1, 1.15, 1], 
                                        opacity: 1,
                                        transition: { 
                                            opacity: { delay: 0.6, duration: 0.2 },
                                            scale: { delay: 0.65, duration: 1.5, repeat: Infinity }
                                        }
                                    }}
                                    exit={{ scale: 0, opacity: 0, transition: { duration: 0.15 } }}
                                    className="absolute top-[118px] z-50 w-10 h-10 rounded-full bg-white border-2 border-pink-200 shadow-md flex items-center justify-center text-xl pointer-events-none"
                                >
                                    💖
                                </motion.div>
                            )}
                        </AnimatePresence>

                        {/* 3. กระดาษจดหมาย (Pulls up high enough to read every line cleanly) */}
                        <motion.div 
                            initial={false}
                            animate={{ 
                                y: isOpen ? -175 : 8, 
                                scaleY: isOpen ? 1 : 0.92,
                                scaleX: isOpen ? 1.03 : 0.98,
                                rotate: isOpen ? -1 : 0,
                                zIndex: isOpen ? 35 : 20,
                                boxShadow: isOpen 
                                    ? "0 20px 40px -10px rgba(190, 24, 93, 0.35)" 
                                    : "0 2px 6px rgba(0, 0, 0, 0.08)"
                            }}
                            transition={{ 
                                y: { 
                                    duration: 0.55, 
                                    ease: [0.22, 1, 0.36, 1],
                                    delay: isOpen ? 0.25 : 0 
                                },
                                scaleY: {
                                    duration: 0.5,
                                    ease: "easeOut",
                                    delay: isOpen ? 0.3 : 0
                                },
                                scaleX: {
                                    duration: 0.5,
                                    delay: isOpen ? 0.25 : 0
                                },
                                rotate: {
                                    duration: 0.55,
                                    ease: "easeOut",
                                    delay: isOpen ? 0.28 : 0
                                },
                                zIndex: {
                                    delay: isOpen ? 0.35 : 0.18
                                }
                            }}
                            style={{ transformOrigin: "bottom center" }}
                            className="absolute w-[92%] h-[96%] bg-[#fffdfd] rounded-xl border-2 border-pink-200 
                                flex flex-col justify-between p-5 overflow-hidden"
                        >
                            {/* Subtle horizontal paper lines */}
                            <div 
                                className="absolute inset-0 pointer-events-none opacity-35"
                                style={{
                                    backgroundImage: "repeating-linear-gradient(transparent, transparent 22px, #fbcfe8 23px)",
                                    backgroundPosition: "0 44px"
                                }}
                            />

                            <div className="relative z-10">
                                <div className="flex items-center justify-between border-b border-pink-200/80 pb-1.5 mb-2">
                                    <h3 className="text-rose-600 font-extrabold text-xl flex items-center gap-1">
                                        <span>Happy Anniversary! ❤️</span>
                                    </h3>
                                    <span className="text-lg">🍓</span>
                                </div>
                                <div className="text-rose-950/85 text-sm leading-[23px] font-medium">
                                    I love you more than anything else and I am so grateful to have you in my life. 
                                    You are my best friend, my partner, and my soulmate. 
                                    I can't wait to spend many more years together and create more beautiful memories. 
                                    Happy anniversary, my love!
                                </div>
                            </div>

                            <div className="relative z-10 text-right text-xs font-bold text-pink-500 pt-1">
                                Forever yours 💕
                            </div>
                        </motion.div>

                        {/* 4. ตัวซองด้านหน้า (Front Pocket) */}
                        <div className="absolute w-full h-full bg-gradient-to-t from-rose-500 to-pink-400 rounded-b-xl z-30 pointer-events-none shadow-inner" 
                             style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 42%, 50% 96%, 100% 42%, 100% 100%, 0% 100%)' }}
                        />
                        {/* 5. ฐานซองด้านในป้องกันจดหมายทะลุ */}
                        <div className="absolute bottom-0 w-full h-1/2 bg-pink-400 rounded-b-xl z-10 pointer-events-none" />
                    </motion.div>

                </motion.div>
            </div>
        </div>
    );
};

const FloatingLoveDecor = () => {
    const items = useMemo(() => {
        const emojis = ["💖", "🌸", "💕", "✨", "🎀"];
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
            {items.map((item) => (
                <motion.div
                    key={item.id}
                    initial={{ y: "105vh", opacity: 0 }}
                    animate={{
                        y: "-10vh",
                        opacity: [0, 0.85, 0.85, 0],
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
                    className="absolute"
                >
                    {item.emoji}
                </motion.div>
            ))}
        </div>
    );
};