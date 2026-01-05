import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Droplets, Thermometer, TestTube2, Sprout, X, Activity, Waves, FlaskConical, Gauge, Shovel } from 'lucide-react';
import db from '../data/db.json';
import { calculateIrrigationNeed } from '../utils/IntelligenceEngine';

const FieldIntelligence = () => {
    const [fields, setFields] = useState(db.fields);
    const [selectedField, setSelectedField] = useState(null);

    // Simulate live variations based on actual thresholds in db
    useEffect(() => {
        const interval = setInterval(() => {
            setFields(currentFields => currentFields.map(field => {
                const crop = db.crops.find(c => c.name === field.crop);
                const noise = (Math.random() - 0.5) * 0.5;
                const newMoisture = Math.max(0, Math.min(100, field.currentMetrics.moisture + noise));

                // Dynamically update status based on thresholds
                let newStatus = 'OPTIMAL';
                if (newMoisture < crop.thresholds.moisture.min) newStatus = 'CRITICAL';
                else if (newMoisture < crop.thresholds.moisture.min + 10) newStatus = 'WARNING';

                return {
                    ...field,
                    status: newStatus,
                    currentMetrics: {
                        ...field.currentMetrics,
                        moisture: newMoisture,
                        temp: Math.max(10, Math.min(45, field.currentMetrics.temp + (Math.random() > 0.5 ? 0.05 : -0.05)))
                    }
                };
            }));
        }, 5000);
        return () => clearInterval(interval);
    }, []);

    const handleFieldClick = (field) => {
        const cropConfig = db.crops.find(c => c.name === field.crop);
        const aiAdvice = calculateIrrigationNeed(field, cropConfig, { rainProbability: 15 });
        setSelectedField({ ...field, cropConfig, aiAdvice });
    };

    return (
        <div className="mb-10">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-bold tracking-tight flex items-center gap-3 text-white">
                    Field Intelligence
                    <span className="text-xs font-normal text-white/40 bg-white/5 px-2 py-0.5 rounded-full">{fields.length} Active Fields</span>
                </h2>
                <div className="flex gap-4">
                    <span className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-white/40">
                        <div className="w-2 h-2 rounded-full bg-neon-green" /> Optimal
                    </span>
                    <span className="flex items-center gap-1.5 text-[10px] uppercase font-bold text-white/40">
                        <div className="w-2 h-2 rounded-full bg-yellow-500" /> Caution
                    </span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {fields.map(field => (
                    <motion.div
                        key={field.id}
                        layout
                        whileHover={{ y: -5, scale: 1.02 }}
                        onClick={() => handleFieldClick(field)}
                        className="glass-card p-6 border-white/5 hover:border-neon-green/30 transition-all duration-500 group cursor-pointer"
                    >
                        <div className="flex justify-between items-start mb-6">
                            <div>
                                <h3 className="text-lg font-bold group-hover:text-neon-green transition-colors text-white">{field.name}</h3>
                                <div className="flex gap-2 mt-1">
                                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest bg-white/5 px-1.5 py-0.5 rounded">{field.crop}</span>
                                    <span className="text-[10px] font-bold text-white/30 uppercase tracking-widest bg-white/5 px-1.5 py-0.5 rounded">{field.soilType}</span>
                                </div>
                            </div>
                            <div className={`px-2 py-1 rounded text-[10px] font-bold tracking-widest border ${field.status === 'OPTIMAL' ? 'bg-neon-green/10 text-neon-green border-neon-green/20' :
                                field.status === 'WARNING' ? 'bg-yellow-500/10 text-yellow-500 border-yellow-500/20' :
                                    'bg-red-500/10 text-red-500 border-red-500/20 animate-pulse'
                                }`}>
                                {field.status}
                            </div>
                        </div>

                        <div className="space-y-4">
                            <StatRow icon={Droplets} label="Moisture" value={`${field.currentMetrics.moisture.toFixed(1)}%`} color="text-blue-400" progress={field.currentMetrics.moisture} />
                            <div className="grid grid-cols-3 gap-2 pt-2">
                                <MiniStat label="N" value={field.currentMetrics.nitrogen} color="text-emerald-400" />
                                <MiniStat label="P" value={field.currentMetrics.phosphorus} color="text-purple-400" />
                                <MiniStat label="K" value={field.currentMetrics.potassium} color="text-orange-400" />
                            </div>
                        </div>
                    </motion.div>
                ))}
            </div>

            <AnimatePresence>
                {selectedField && (
                    <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-deep-black/90 backdrop-blur-xl">
                        <motion.div
                            initial={{ scale: 0.9, opacity: 0, y: 30 }}
                            animate={{ scale: 1, opacity: 1, y: 0 }}
                            exit={{ scale: 0.9, opacity: 0, y: 30 }}
                            className="glass-card max-w-3xl w-full p-10 relative border-white/10 shadow-emerald/10"
                        >
                            <button
                                onClick={() => setSelectedField(null)}
                                className="absolute top-8 right-8 p-2 hover:bg-white/10 rounded-xl text-white/40 hover:text-white transition-all"
                            >
                                <X className="w-6 h-6" />
                            </button>

                            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
                                <div className="space-y-8">
                                    <div>
                                        <h2 className="text-4xl font-bold font-heading text-white">{selectedField.name}</h2>
                                        <p className="text-white/40 mt-1 uppercase tracking-widest text-[10px] font-bold">{selectedField.crop} Management Core</p>
                                    </div>

                                    <div className="grid grid-cols-2 gap-4">
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                            <p className="text-[10px] text-white/40 uppercase mb-2 font-heading font-bold">Moisture Target</p>
                                            <p className="text-xl font-bold text-white">
                                                {selectedField.cropConfig.thresholds.moisture.min}% - {selectedField.cropConfig.thresholds.moisture.max}%
                                            </p>
                                        </div>
                                        <div className="p-4 bg-white/5 rounded-2xl border border-white/5">
                                            <p className="text-[10px] text-white/40 uppercase mb-2 font-heading font-bold">Fertilizer Type</p>
                                            <p className="text-xl font-bold text-yellow-400">{selectedField.cropConfig.fertilizer}</p>
                                        </div>
                                    </div>

                                    <div className="space-y-4">
                                        <DetailBox icon={Shovel} label="Soil Composition" value={selectedField.soilType} sub="High Retention Capacity" />
                                        <DetailBox icon={Thermometer} label="Thermal Signature" value={`${selectedField.currentMetrics.temp.toFixed(1)}°C`} sub="Core Sensor Active" />
                                    </div>
                                </div>

                                <div className="space-y-6">
                                    <div className={`p-6 rounded-3xl border transition-all duration-500 ${selectedField.aiAdvice.priority === 'RED' ? 'bg-red-500/10 border-red-500/30' :
                                            selectedField.aiAdvice.priority === 'YELLOW' ? 'bg-yellow-500/10 border-yellow-500/30' :
                                                'bg-neon-green/10 border-neon-green/30'
                                        }`}>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div className="p-2 bg-white/10 rounded-xl">
                                                <Activity className={`w-5 h-5 ${selectedField.aiAdvice.priority === 'RED' ? 'text-red-500' : 'text-neon-green'}`} />
                                            </div>
                                            <h4 className="font-bold text-white">AI Irrigation Prescription</h4>
                                        </div>
                                        <div className="space-y-4">
                                            <div>
                                                <p className="text-[10px] text-white/40 uppercase mb-1 font-bold">Recommendation</p>
                                                <p className="text-lg font-bold text-white leading-tight">
                                                    {selectedField.aiAdvice.needed ? `Deliver ${selectedField.aiAdvice.amount}` : "No Irrigation Needed"}
                                                </p>
                                            </div>
                                            <div className="p-3 bg-white/5 rounded-xl border border-white/5">
                                                <p className="text-sm text-white/80 italic leading-relaxed">
                                                    "{selectedField.aiAdvice.time}"
                                                </p>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex gap-4">
                                        <button className="flex-1 neon-bg text-black font-bold py-4 rounded-2xl hover:scale-105 transition-transform">
                                            Apply Strategy
                                        </button>
                                        <button className="flex-1 bg-white/5 text-white font-bold py-4 rounded-2xl border border-white/10 hover:bg-white/10 transition-colors">
                                            Export Logs
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                )}
            </AnimatePresence>
        </div>
    );
};

const MiniStat = ({ label, value, color }) => (
    <div className="bg-white/[0.03] rounded-xl p-2 border border-white/5 text-center">
        <p className="text-[8px] text-white/30 uppercase font-bold mb-0.5">{label}</p>
        <p className={`text-xs font-bold ${color}`}>{value}%</p>
    </div>
);

const StatRow = ({ icon: Icon, label, value, color, progress }) => (
    <div className="space-y-2">
        <div className="flex justify-between text-xs">
            <div className="flex items-center gap-2 text-white/40">
                <Icon className={`w-3.5 h-3.5 ${color}`} />
                <span className="font-bold uppercase tracking-widest text-[9px]">{label}</span>
            </div>
            <span className="font-bold text-white">{value}</span>
        </div>
        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
            <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 0.5 }}
                className={`h-full ${color.replace('text', 'bg')} shadow-[0_0_10px_currentColor]`}
            />
        </div>
    </div>
);

const DetailBox = ({ icon: Icon, label, value, sub }) => (
    <div className="flex gap-4 items-center">
        <div className="p-3 bg-white/5 rounded-2xl text-neon-green h-fit border border-white/5 shadow-inner">
            <Icon className="w-5 h-5" />
        </div>
        <div>
            <p className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{label}</p>
            <p className="text-xl font-bold text-white -mt-0.5">{value}</p>
            <p className="text-[10px] text-white/30 font-medium">{sub}</p>
        </div>
    </div>
);

export default FieldIntelligence;
