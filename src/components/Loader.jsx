import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export default function Loader({ onComplete }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        let current = 0;
        const duration = 2100; // 2.5 seconds total
        const intervalTime = duration / 100;

        const timer = setInterval(() => {
            current += 1;
            setCount(current);
            if (current >= 100) {
                clearInterval(timer);
                setTimeout(() => {
                    onComplete();
                }, 200); // Small pause before exit animation
            }
        }, intervalTime);

        return () => clearInterval(timer);
    }, [onComplete]);

    return (
        <motion.div
            key="loader"
            className="fixed inset-0 z-[9999] bg-[#F9F8F6] text-black flex flex-col justify-end pb-[5vh] overflow-hidden"
        >
            <div className="relative w-full h-[8vw]">
                {/* The inner div prevents horizontal overflow on the text animation */}
                <motion.div
                    className="absolute bottom-0 font-[var(--font-heading)] font-bold text-[8vw] leading-none tracking-tighter"
                    initial={{ left: "0%", x: "0%" }}
                    animate={{ left: "100%", x: "-100%" }}
                    transition={{ duration: 2.5, ease: "easeInOut" }}
                    style={{ paddingRight: '24px', paddingLeft: '24px' }}
                >
                    {count}
                </motion.div>
            </div>
        </motion.div>
    );
}
