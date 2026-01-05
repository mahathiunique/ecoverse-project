import React, { useMemo } from 'react';
import { motion } from 'framer-motion';

const BackgroundDrops = () => {
    const drops = useMemo(() => {
        return Array.from({ length: 25 }).map((_, i) => ({
            id: i,
            left: `${Math.random() * 100}%`,
            delay: Math.random() * 5,
            duration: 2 + Math.random() * 3,
            size: 2 + Math.random() * 4,
            opacity: 0.1 + Math.random() * 0.2
        }));
    }, []);

    return (
        <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
            {drops.map((drop) => (
                <motion.div
                    key={drop.id}
                    initial={{ y: -100, opacity: 0 }}
                    animate={{
                        y: ['0vh', '110vh'],
                        opacity: [0, drop.opacity, drop.opacity, 0]
                    }}
                    transition={{
                        duration: drop.duration,
                        repeat: Infinity,
                        delay: drop.delay,
                        ease: "linear"
                    }}
                    style={{
                        position: 'absolute',
                        left: drop.left,
                        width: '1px',
                        height: `${drop.size * 5}px`,
                        background: 'linear-gradient(to bottom, transparent, rgba(57, 255, 20, 0.4))',
                        boxShadow: '0 0 8px rgba(57, 255, 20, 0.2)',
                        borderRadius: '100px'
                    }}
                />
            ))}
        </div>
    );
};

export default BackgroundDrops;
