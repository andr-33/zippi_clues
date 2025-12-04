import { motion } from 'framer-motion';
import botin from '../assets/botin.png';

const ClueReveal = ({ clue }) => {
    return (
        <motion.div
            initial={{ opacity: 0, y: 50, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="absolute inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50 p-6"
        >
            <div className="bg-white p-8 rounded-2xl shadow-2xl max-w-md w-full text-center">
                <h2 className="text-2xl font-bold text-black mb-4">¡Pista Revelada!</h2>
                <img
                    src={botin}
                    alt="Pista"
                    className="w-[350px] h-[auto] object-contain mx-auto"
                />
                <p className="mt-6 text-sm text-gray-400">
                    Shhhh... no lo compartas
                </p>
            </div>
        </motion.div>
    );
};

export default ClueReveal;
