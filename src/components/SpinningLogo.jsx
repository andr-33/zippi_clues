import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import logo from '../assets/logo.png';
import zentroLogo from '../assets/zentro_logo.png';

const SpinningLogo = ({ onSpinComplete }) => {
    const [clickCount, setClickCount] = useState(0);
    const hasCompleted = useRef(false);

    // Threshold for revealing the clue
    const CLICK_THRESHOLD = 11;

    const phrases = [
        "PICA A ZIPPI",
        "¡Eso es!",
        "¡Dale más!",
        "¡Sigue así!",
        "¡Aún falta!",
        "¡No te canses!",
        "¡Ya casi!",
        "¡Un poco más!",
        "¡Estás cerca!",
        "¡Muy cerca!",
        "¡Una más!"
    ];

    const handleTap = () => {
        if (hasCompleted.current) return;

        const newClickCount = clickCount + 1;
        setClickCount(newClickCount);

        if (newClickCount >= CLICK_THRESHOLD) {
            hasCompleted.current = true;
            onSpinComplete();
        }
    };

    // Calculate scale based on clicks (starts at 1, grows 5% per click)
    const currentScale = 1 + (clickCount * 0.05);

    // Get current phrase, defaulting to the last one if we exceed the array
    const currentPhrase = phrases[Math.min(clickCount, phrases.length - 1)];

    return (
        <div className="relative flex flex-col items-center justify-center h-screen bg-[#050605] transition-colors duration-500 ease-out">
            <p className="mb-24 text-2xl font-bold uppercase tracking-widest animate-pulse text-white text-center px-4">
                {currentPhrase}
            </p>

            <motion.div
                className="cursor-pointer rounded-full"
                animate={{ scale: currentScale }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                onClick={handleTap}
                whileTap={{ scale: currentScale + 0.05 }} // Slight extra bump on press
            >
                <div className="w-48 h-48 flex items-center justify-center bg-white rounded-full text-primary overflow-hidden">
                    <img src={logo} alt="Zippi Logo" className="w-40 h-40 object-contain" />
                </div>
            </motion.div>

            <div className="absolute bottom-4 right-4 flex items-center gap-2 opacity-80">
                <span className="text-[10px] text-gray-400 uppercase tracking-wider">Powered by</span>
                <img src={zentroLogo} alt="Zentro" className="h-6 w-auto object-contain" />
            </div>
        </div>
    );
};

export default SpinningLogo;
