import { useState } from "react"
import { motion, AnimatePresence } from 'framer-motion';
import ConfettiExplosion from 'react-confetti-explosion';
import { useNavigate } from 'react-router-dom';

const confettiParams = {
  force: 0.8,
  duration: 4000,
  particleCount: 200,
  width: 1600,
  colors: ['#FFFFFF', '#F357B5', '#D946EF', '#EC4899', '#FFE066'],
};

export const First = () => {
  const [show, setShow] = useState(false);
  const [exploding, setExploding] = useState(false);
  const handleClick = () => {
    // ป้องกันการกดซ้ำถ้าเปิดไปแล้ว
    if (show) return; 

    setShow(true); // เปลี่ยนจากของขวัญเป็นข้อความ (ค้างไว้ตลอดกาล)
    setExploding(true); // เริ่มจุดพลุ
    
    // ปิดแค่ตัวพลุเมื่อจบเวลา แต่ไม่ต้องสั่ง setShow(false)
    setTimeout(() => {
      setExploding(false);
    }, confettiParams.duration);
  }

  return (
    <div className="w-full min-h-dvh flex justify-center items-center bg-[#F357B5] relative overflow-hidden">
      
      {/* พลุ */}
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 pointer-events-none z-50">
        {exploding && <ConfettiExplosion {...confettiParams} />}
      </div>

      <AnimatePresence mode="wait">
        {!show ? (
          <motion.div
            key="present" // Key สำคัญมากสำหรับการสลับหน้า
            initial={{ scale: 0 }}
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, -5, 5, -5, 0]
            }}
            transition={{ 
              duration: 2, 
              repeat: Infinity,
              ease: "easeInOut" 
            }}
            exit={{ 
        scale: 0, 
        opacity: 0, 
        transition: { duration: 1 } 
      }}
            onClick={handleClick}
            className="text-9xl cursor-pointer "
          >
            🎁
          </motion.div>
        ) : (
            <div className="relative w-full h-full flex items-center justify-center">
            <HeartRain />
            <RoseRain />
            <GiftRain />
          <motion.div
            key="text" // เมื่อ key เปลี่ยนเป็น text มันจะค้างอยู่ที่นี่
            initial={{ y: 20, opacity: 0 }}
            animate={{ 
              y: [0, -10, 0],
              opacity: 1 
            }}
            transition={{ 
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              opacity: { duration: 0.5 }
            }}
            className="text-rose-600 text-4xl md:text-6xl font-black text-center z-10 relative"
          >
            Happy Anniversary 4 years <br />
            My Love ❤️
          </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  )
}
const HeartRain = () => {
  // สร้างหัวใจ 15 ดวง (กำลังดีสำหรับหน้าจอ iPad ไม่รกเกินไป)
  const hearts = Array.from({ length: 100 });

  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {hearts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{ 
            y: "110vh", // ตกลงไปจนเลยขอบล่าง
            opacity: [0, 1, 1, 0], // ค่อยๆ ปรากฏ แล้วค่อยๆ จางหายตอนใกล้ถึงพื้น
            x: [ (i * 7) + "vw", (i * 7 + (Math.random() * 5 - 2)) + "vw" ] // สุ่มตำแหน่งแนวนอน
          }}
          transition={{ 
            duration: Math.random() * 2 + 3, // สุ่มความเร็ว 3-5 วินาที
            repeat: Infinity, 
            delay: Math.random() * 2, // สุ่มจังหวะเริ่มตก
            ease: "linear"
          }}
          className="absolute text-2xl"
        >
          ❤️
        </motion.div>
      ))}
    </div>
  );
};
const GiftRain = () => {
  // สร้างของขวัญ 15 ชิ้น (กำลังดีสำหรับหน้าจอ iPad ไม่รกเกินไป)
  const navigate = useNavigate();
  const gifts = Array.from({ length: 100 });

  return (
    <div className="fixed inset-0  overflow-hidden z-1">
      {gifts.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{ 
            y: "110vh", // ตกลงไปจนเลยขอบล่าง
            opacity: [0, 1, 1, 0], // ค่อยๆ ปรากฏ แล้วค่อยๆ จางหายตอนใกล้ถึงพื้น
            x: [ (i * 7) + "vw", (i * 7 + (Math.random() * 5 - 2)) + "vw" ] // สุ่มตำแหน่งแนวนอน
          }}
          transition={{ 
            duration: Math.random() * 2 + 3, // สุ่มความเร็ว 3-5 วินาที
            repeat: Infinity, 
            delay: Math.random() * 2, // สุ่มจังหวะเริ่มตก
            ease: "linear"
          }}
          className="absolute text-2xl cursor-pointer"
          onClick={() => {
            // ฟังก์ชันที่จะถูกเรียกเมื่อคลิกที่ของขวัญ
            navigate('/second'); // นำทางไปยังหน้า /second
          }}
        >
          🎁
        </motion.div>
      ))}
    </div>
  );
};
const RoseRain = () => {
  // สร้างหัวใจ 15 ดวง (กำลังดีสำหรับหน้าจอ iPad ไม่รกเกินไป)
  const roses = Array.from({ length: 100 });

  return (
    <div className="fixed inset-0  overflow-hidden z-0 pointer-events-none">
      {roses.map((_, i) => (
        <motion.div
          key={i}
          initial={{ y: -100, opacity: 0 }}
          animate={{ 
            y: "110vh", // ตกลงไปจนเลยขอบล่าง
            opacity: [0, 1, 1, 0], // ค่อยๆ ปรากฏ แล้วค่อยๆ จางหายตอนใกล้ถึงพื้น
            x: [ (i * 7) + "vw", (i * 7 + (Math.random() * 5 - 2)) + "vw" ] // สุ่มตำแหน่งแนวนอน
          }}
          transition={{ 
            duration: Math.random() * 2 + 3, // สุ่มความเร็ว 3-5 วินาที
            repeat: Infinity, 
            delay: Math.random() * 2, // สุ่มจังหวะเริ่มตก
            ease: "linear"
          }}
          className="absolute text-2xl"
        >
          🌹
        </motion.div>
      ))}
    </div>
  );
};