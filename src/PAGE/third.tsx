import { useState } from "react";
import { motion } from "framer-motion";

export const Third = () => {
    const [isOpen, setIsOpen] = useState<boolean>(false);
    const [rotate, setRotate] = useState<boolean>(false);

    return (
        <div className="w-full min-h-dvh flex justify-center items-center bg-[#F357B5] relative overflow-hidden flex-col gap-10">
            
            {/* ปุ่มกดเพื่อหมุน */}
            <button 
                className="px-6 py-3 bg-white text-[#F357B5] font-bold rounded-full text-xl shadow-xl hover:scale-105 transition-all z-50 absolute bottom-10"
                onClick={() => setRotate(!rotate)}
            >
                {rotate ? "Turn Back" : "Try it!"}
            </button>

            {/* Container หลักที่ใช้ทำ 3D Effect */}
            <div style={{ perspective: 1000 }} >
                <motion.div 
                    className="relative w-[400px] h-64 cursor-pointer"
                    initial={false}
                    animate={{ rotateY: rotate ? 180 : 0 }}
                    transition={{ duration: 0.8, ease: "easeInOut" }}
                    style={{ transformStyle: "preserve-3d" }}
                >
                    
                    {/* --- [หน้าซอง: ด้านที่เห็นคำว่า Dear...] --- */}
                    <div 
                        className="absolute w-full h-full bg-[#ef4444] rounded-lg shadow-2xl flex flex-col items-center justify-center"
                        style={{ backfaceVisibility: "hidden"
                         }}
                    >
                        <div className="text-white text-center">
                            <p className="text-2xl font-light italic">Special Delivery for</p>
                            <h2 className="text-3xl font-black mt-2">Dear Berry ❤️</h2>
                            
                        </div>
                    </div>

                    {/* --- [หลังซอง: ด้านที่มีจดหมาย] --- */}
                    <motion.div 
                        className="absolute w-full h-full bg-[#f87171] rounded-b-lg flex items-center justify-center"
                        style={{ 
                            backfaceVisibility: "hidden", 
                            rotateY: 180 // พลิกเตรียมไว้เพื่อให้พอ RotateY แล้วมันหันมาหาเราพอดี
                        }}
                        onClick={() => setIsOpen(!isOpen)}
                    >
                        {/* ฝาซอง (Flap) */}
                        <motion.div 
                            initial={false}
                            animate={{ 
                                rotateX: isOpen ? 180 : 0,
                                zIndex: isOpen ? 0 : 40 
                            }}
                            transition={{ duration: 0.5 }}
                            style={{ transformOrigin: "top" }}
                            className="absolute top-0 left-0 w-0 h-0 
                                border-l-[200px] border-l-transparent 
                                border-r-[200px] border-r-transparent 
                                border-t-[150px] border-t-[#ef4444] 
                                z-40"
                        />

                        {/* กระดาษจดหมาย (Letter) */}
                        <motion.div 
                            initial={false}
                            animate={{ 
                                y: isOpen ? -200 : 0, 
                                scale: isOpen ? 1.05 : 1
                            }}
                            transition={{ delay: 0.2, duration: 0.5 }}
                            className="absolute w-[92%] h-[90%] bg-white rounded-md shadow-lg 
                                z-20 flex flex-col items-start justify-start p-6 overflow-hidden"
                        >
                            <h3 className="text-[#F357B5] font-bold text-2xl mb-2">Happy Anniversary! ❤️</h3>
                            <div className="text-gray-600 text-sm leading-relaxed overflow-y-auto">
                                I love you more than anything else and I am so grateful to have you in my life. 
                                You are my best friend, my partner, and my soulmate. 
                                I can't wait to spend many more years together and create more beautiful memories. 
                                Happy anniversary, my love!
                            </div>
                        </motion.div>

                        {/* ตัวซองด้านหน้า (Front of Backside) */}
                        <div className="absolute w-full h-full bg-[#f87171] rounded-lg z-30 pointer-events-none" 
                             style={{ clipPath: 'polygon(0% 0%, 100% 0%, 100% 100%, 0% 100%, 0% 40%, 50% 100%, 100% 40%, 100% 100%, 0% 100%)' }}
                        />
                        {/* ฐานซองด้านในป้องกันจดหมายทะลุ */}
                        <div className="absolute bottom-0 w-full h-1/2 bg-[#f87171] rounded-b-lg z-10" />
                    </motion.div>

                </motion.div>
            </div>
        </div>
    );
}