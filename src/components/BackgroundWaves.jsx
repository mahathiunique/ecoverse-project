import React from 'react';
import { motion } from 'framer-motion';

const BackgroundWaves = () => {
    return (
        <div className="fixed inset-0 z-[-1] overflow-hidden bg-deep-black">
            {/* Abstract Gradient Glows */}
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-glow/20 rounded-full blur-[120px]" />
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-neon-green/10 rounded-full blur-[120px]" />

            {/* Animated Waves container */}
            <div className="absolute inset-0 opacity-40">
                {[1, 2, 3].map((i) => (
                    <motion.div
                        key={i}
                        className="absolute bottom-0 left-[-50%] w-[200%] h-[60%] border-t-[2px] border-emerald-glow/30"
                        style={{
                            borderRadius: '45%',
                            background: `linear-gradient(to top, rgba(16, 185, 129, ${0.1 / i}), transparent)`,
                        }}
                        animate={{
                            rotate: 360,
                            x: [0, -50, 0],
                            y: [0, 20, 0],
                        }}
                        transition={{
                            duration: 20 + i * 5,
                            repeat: Infinity,
                            ease: "linear",
                        }}
                    />
                ))}
            </div>

            {/* Noise Texture Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay" />
        </div>
    );
};

export default BackgroundWaves;
