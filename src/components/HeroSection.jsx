import React from 'react';
import { motion } from 'framer-motion';
import { Activity, Clock, ShieldCheck, Zap } from 'lucide-react';

const HeroSection = () => {
    return (
        <div className="mb-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-8 relative overflow-hidden emerald-gradient border-none"
            >
                <div className="absolute top-0 right-0 w-96 h-96 bg-white/10 blur-[100px] -mr-48 -mt-48" />

                <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
                    <div>
                        <div className="flex items-center gap-3 mb-4">
                            <span className="px-3 py-1 bg-neon-green/20 text-neon-green text-xs font-bold rounded-full border border-neon-green/30 flex items-center gap-2">
                                <span className="w-2 h-2 bg-neon-green rounded-full animate-pulse shadow-neon" />
                                SYSTEM LIVE
                            </span>
                            <span className="text-white/40 text-xs tracking-widest uppercase">North Vineyard Cluster v2.4</span>
                        </div>
                        <h1 className="text-4xl lg:text-5xl font-bold mb-4 tracking-tight">
                            Empowering Farmers With <br />
                            <span className="text-neon-green neon-text-glow">AI Intelligence</span>
                        </h1>
                        <p className="text-white/60 text-lg font-medium max-w-lg">
                            Optimizing water distribution across 420 hectares with real-time soil analysis.
                        </p>
                    </div>

                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
                        <StatCard icon={Activity} label="Efficiency" value="94.2%" trend="+2.4%" />
                        <StatCard icon={Clock} label="Next Sync" value="14:00" />
                        <StatCard
                            icon={Droplets}
                            label="Hydration"
                            value="88%"
                            trend="Optimal"
                            clickable={true}
                            onClick={() => window.dispatchEvent(new CustomEvent('open-hydration-data'))}
                        />
                        <StatCard icon={ShieldCheck} label="Health Index" value="Stable" trend="Normal" />
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

const StatCard = ({ icon: Icon, label, value, trend, clickable, onClick }) => (
    <motion.div
        whileHover={clickable ? { scale: 1.05, backgroundColor: 'rgba(255,255,255,0.15)' } : {}}
        onClick={onClick}
        className={`bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/10 min-w-[140px] ${clickable ? 'cursor-pointer hover:border-neon-green/50 transition-colors' : ''}`}
    >
        <div className="flex items-center gap-2 text-white/60 mb-2">
            <Icon className="w-4 h-4" />
            <span className="text-[10px] font-bold uppercase tracking-widest">{label}</span>
        </div>
        <div className="flex items-end gap-2">
            <span className="text-xl font-bold text-white">{value}</span>
            {trend && <span className="text-[10px] text-neon-green font-bold mb-1">{trend}</span>}
        </div>
    </motion.div>
);

import { Droplets } from 'lucide-react';

export default HeroSection;
