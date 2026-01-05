import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Droplets, Waves, Thermometer, Wind, Zap, Activity, Info, FlaskConical, Gauge } from 'lucide-react';
import db from '../data/db.json';

const HydrationDataModal = () => {
    const [isOpen, setIsOpen] = useState(false);

    useEffect(() => {
        const handleOpen = () => setIsOpen(true);
        window.addEventListener('open-hydration-data', handleOpen);
        return () => window.removeEventListener('open-hydration-data', handleOpen);
    }, []);

    if (!isOpen) return null;

    const aggregateData = {
        avgMoisture: 62.4,
        totalWaterReserved: "45.2k L",
        dailyConsumption: "1.2k L",
        humidity: 45,
        temp: 24
    };

    return (
        <AnimatePresence>
            <div className="fixed inset-0 z-[1000] flex items-center justify-center p-6 bg-deep-black/90 backdrop-blur-2xl">
                <motion.div
                    initial={{ scale: 0.9, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.9, opacity: 0, y: 50 }}
                    className="glass-card max-w-5xl w-full p-12 relative border-white/10 shadow-emerald/20 overflow-hidden"
                >
                    {/* Background Glow */}
                    <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-neon-green/5 blur-[120px] -mr-64 -mt-64" />

                    <button
                        onClick={() => setIsOpen(false)}
                        className="absolute top-8 right-8 p-3 hover:bg-white/10 rounded-2xl text-white/40 hover:text-white transition-all z-20"
                    >
                        <X className="w-6 h-6" />
                    </button>

                    <div className="relative z-10">
                        <div className="flex items-center gap-4 mb-10">
                            <div className="p-4 bg-neon-green/20 rounded-3xl border border-neon-green/30 text-neon-green h-fit">
                                <Droplets className="w-10 h-10 shadow-neon" />
                            </div>
                            <div>
                                <h2 className="text-5xl font-bold font-heading text-white tracking-tight">Hydration Intelligence</h2>
                                <p className="text-white/40 mt-1 uppercase tracking-widest text-xs font-bold">Comprehensive Moisture & Water Lifecycle Data</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                            <MetricCard icon={Gauge} label="Avg Soil Moisture" value={`${aggregateData.avgMoisture}%`} sub="Target: 65%" color="text-blue-400" />
                            <MetricCard icon={Waves} label="Total Reservoir" value={aggregateData.totalWaterReserved} sub="94% Capacity" color="text-emerald-400" />
                            <MetricCard icon={Activity} label="Efficiency Score" value="A+" sub="Optimized by AI" color="text-neon-green" />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                            <div className="space-y-6">
                                <h3 className="text-xl font-bold text-white flex items-center gap-3">
                                    <Info className="w-5 h-5 text-neon-green" />
                                    Environmental Synergies
                                </h3>
                                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                                    <DataRow icon={Wind} label="Air Humidity" value={`${aggregateData.humidity}%`} />
                                    <DataRow icon={Thermometer} label="Ambient Temp" value={`${aggregateData.temp}°C`} />
                                    <DataRow icon={FlaskConical} label="NPK Aggregation" value="Balanced" />
                                    <DataRow icon={Zap} label="Evaporation Risk" value="Low" />
                                </div>
                                <div className="p-6 bg-white/5 rounded-3xl border border-white/10 mt-8">
                                    <p className="text-sm text-white/80 leading-relaxed italic">
                                        "Current hydration levels are within the 85th percentile of optimal growth curves. Evaporation risk is minimal due to high humidity levels. No immediate surge in irrigation required."
                                    </p>
                                </div>
                            </div>

                            <div className="flex flex-col">
                                <h3 className="text-xl font-bold text-white mb-6">Regional Breakdown</h3>
                                <div className="space-y-4 max-h-[400px] overflow-y-auto pr-2 custom-scrollbar">
                                    {db.fields.map(field => (
                                        <div key={field.id} className="p-4 bg-white/5 rounded-2xl border border-white/5 flex items-center justify-between group hover:bg-white/10 transition-all">
                                            <div>
                                                <p className="font-bold text-white group-hover:text-neon-green transition-colors">{field.name}</p>
                                                <p className="text-[10px] text-white/30 uppercase tracking-widest">{field.crop} • {field.soilType}</p>
                                            </div>
                                            <div className="text-right">
                                                <p className="text-lg font-bold text-white">{field.currentMetrics.moisture.toFixed(1)}%</p>
                                                <p className="text-[10px] text-neon-green font-bold uppercase">{field.status}</p>
                                            </div>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>
                </motion.div>
            </div>
        </AnimatePresence>
    );
};

const MetricCard = ({ icon: Icon, label, value, sub, color }) => (
    <div className="p-6 bg-white/5 rounded-[32px] border border-white/10 h-full">
        <Icon className={`w-8 h-8 ${color} mb-4`} />
        <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-1">{label}</p>
        <p className="text-3xl font-bold text-white tracking-tight">{value}</p>
        <p className="text-xs text-white/30 mt-1">{sub}</p>
    </div>
);

const DataRow = ({ icon: Icon, label, value }) => (
    <div className="flex items-center gap-4 p-4 bg-white/[0.03] rounded-2xl border border-white/5">
        <div className="p-2 bg-white/5 rounded-xl text-white/40">
            <Icon className="w-5 h-5" />
        </div>
        <div>
            <p className="text-[9px] text-white/30 uppercase tracking-widest font-bold">{label}</p>
            <p className="text-base font-bold text-white tracking-tight">{value}</p>
        </div>
    </div>
);

export default HydrationDataModal;
