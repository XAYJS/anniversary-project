import { useState } from "react";
import { useNavigate } from "react-router-dom";

export const Second = () => {
    const [anwser, setAnswer] = useState<boolean>(false);
    const navigate = useNavigate();
    const [noTransform, setNoTransform] = useState({ x: 0, y: 0 });

    const handleMoveOn = () => {
        // สุ่มระยะที่จะให้มัน "กระโดด" หนี
        const randomX = Math.floor(Math.random() * 600 - 300); // สุ่ม -300 ถึง 300px
        const randomY = Math.floor(Math.random() * 400 - 200); // สุ่ม -200 ถึง 200px
        setNoTransform({ x: randomX, y: randomY });
    };

    const handleYes = () => {
        setAnswer(true);
        setTimeout(() => {
            navigate('/third'); 
        }, 5000);
    };

    return (  
        <div className="w-full min-h-dvh flex justify-center items-center bg-[#F357B5] relative overflow-hidden flex-col gap-10">
            {anwser ? (
                // ต้องมี Fragment <> </> ครอบเพราะมี 2 div
                <div className="flex flex-col items-center gap-5">
                    <img 
                        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExb2U1dTZqM2c0c3ZpZWFxYWkyYzJzbnJkemt6YWwwdzF3a3Q1MG5rYSZlcD12MV9naWZzX3NlYXJjaCZjdD1n/KmxmoHUGPDjfQXqGgv/giphy.gif"
                        alt="Anniversary GIF"
                        className="w-128 h-auto rounded-xl shadow-2xl mx-auto mt-4" 
                    />
                </div>
            ) : (
                <>
                    <img 
                        src="https://media.giphy.com/media/v1.Y2lkPTc5MGI3NjExM3NueXpqcWtwZHF4bm94bm94bm94bm94bm94bm94bm94JmVwPXYxX2dpZnNfc2VhcmNoJmN0PWc/6C9gvbueaPF8LGMHsQ/giphy.gif"
                        alt="Anniversary GIF"
                        className="w-64 h-auto rounded-xl shadow-2xl mx-auto mt-4" 
                    />
                    <h1 className="text-7xl text-white font-black">Do you love me?</h1>
                    
                    {/* กำหนดความสูงให้ container เพื่อให้ปุ่ม absolute มีพื้นที่วิ่ง */}
                    <div className="flex relative w-full h-32 justify-center items-center">
                        <button 
                            className="px-6 py-3 bg-green-500 text-white rounded-lg text-2xl hover:bg-green-600 transition-all z-10" 
                            onClick={handleYes}
                        >
                            Yes
                        </button>
                        
                        <button 
                            style={{ 
                                transform: `translate(${noTransform.x}px, ${noTransform.y}px)`,
                                transition: "all 0.3s cubic-bezier(0.34, 1.56, 0.64, 1)"
                            }}
                            onMouseEnter={handleMoveOn}
                            onClick={handleMoveOn}
                            className="px-6 py-3 bg-red-500 text-white rounded-lg text-2xl absolute ml-60"
                        >
                            No
                        </button>
                    </div>
                </>
            )}
        </div>
    );
}; // ปิด function ให้ถูกต้อง