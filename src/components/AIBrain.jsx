import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Brain, Sparkles, CheckCircle2, Loader2, AlertTriangle, Info } from 'lucide-react';
import db from '../data/db.json';
import { calculateIrrigationNeed, detectAnomalies } from '../utils/IntelligenceEngine';

const AIBrain = () => {
    const [isDeploying, setIsDeploying] = useState(false);
    const [isDeployed, setIsDeployed] = useState(false);
    const [recommendations, setRecommendations] = useState([]);
    const [anomalies, setAnomalies] = useState([]);

    useEffect(() => {
        // Run AI Analysis Simulation on specific fields
        const field1 = db.fields[0];
        const field2 = db.fields[1];
        const crop1 = db.crops.find(c => c.name === field1.crop);
        const crop2 = db.crops.find(c => c.name === field2.crop);

        const r1 = calculateIrrigationNeed(field1, crop1, { rainProbability: 10 });
        const r2 = calculateIrrigationNeed(field2, crop2, { rainProbability: 10 });

        setRecommendations([
            { fieldName: field1.name, ...r1 },
            { fieldName: field2.name, ...r2 },
        ]);

        const a1 = detectAnomalies(field1);
        const a2 = detectAnomalies(field2);
        setAnomalies([...a1, ...a2]);
    }, []);

    const handleDeploy = () => {
        setIsDeploying(true);
        setTimeout(() => {
            setIsDeploying(false);
            setIsDeployed(true);
            setTimeout(() => setIsDeployed(false), 3000);
        }, 2000);
    };

    return (
        <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass-card p-6 border-neon-green/10 relative overflow-hidden group h-full flex flex-col"
        >
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <Brain className="w-24 h-24 text-neon-green" />
            </div>

            <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-2 text-neon-green">
                    <Sparkles className="w-5 h-5 animate-pulse" />
                    <h2 className="text-xl font-bold tracking-tight text-white">AI Control Unit</h2>
                </div>
                <div className="px-2 py-0.5 bg-white/5 rounded text-[10px] text-white/40 font-bold uppercase tracking-widest">
                    Live Engine
                </div>
            </div>

            <div className="space-y-5 relative z-10 flex-1">
                {recommendations.length > 1 && (
                    <div className={`p-4 rounded-2xl border transition-all duration-500 relative group/card ${isDeployed ? 'bg-emerald-glow/20 border-emerald-glow' : 'bg-white/5 border-white/10 hover:border-neon-green/30'}`}>
                        <div className="flex justify-between items-start mb-3">
                            <span className="text-[10px] font-bold text-white/40 uppercase tracking-widest">{recommendations[1].fieldName}</span>
                            <Info className="w-3 h-3 text-white/20" />
                        </div>
                        <p className="text-[13px] font-medium mb-4 leading-relaxed text-white">
                            {isDeployed
                                ? `Tactical push complete. ${recommendations[1].amount} deployed to ${recommendations[1].fieldName}.`
                                : `Target ${recommendations[1].amount} for root hydration. Preferred onset: 6:00 AM.`
                            }
                        </p>
                        <div className="flex items-center justify-between pt-2 border-t border-white/5">
                            <span className="text-xs font-bold text-neon-green">98.4% Confidence</span>
                            <button
                                onClick={handleDeploy}
                                disabled={isDeploying || isDeployed}
                                className={`flex items-center gap-2 px-3 py-1.5 rounded-lg border font-bold text-xs transition-all ${isDeployed
                                    ? 'bg-emerald-glow text-white border-emerald-glow'
                                    : 'bg-white/5 text-white border-white/10 hover:bg-neon-green/20 hover:text-neon-green'
                                    }`}
                            >
                                {isDeploying ? <Loader2 className="w-3 h-3 animate-spin" /> : isDeployed ? <CheckCircle2 className="w-3 h-3" /> : 'Execute'}
                            </button>
                        </div>
                    </div>
                )}

                {anomalies.length > 0 && (
                    <div className="space-y-3">
                        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-red-400 mb-1">
                            <AlertTriangle className="w-3 h-3" /> System Anomalies
                        </div>
                        {anomalies.map((a, i) => (
                            <div key={i} className="p-3 bg-red-500/5 border border-red-500/10 rounded-xl flex gap-3 items-start">
                                <div className="w-2 h-2 rounded-full bg-red-500 mt-1.5 shrink-0" />
                                <p className="text-[12px] text-red-200/70 font-medium leading-tight">{a.msg}</p>
                            </div>
                        ))}
                    </div>
                )}

                <div className="grid grid-cols-2 gap-3 mt-auto">
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
                        <p className="text-[9px] text-white/40 uppercase mb-1 font-bold">Yield Potential</p>
                        <p className="text-lg font-bold text-white tracking-tight">92<span className="text-xs text-neon-green ml-1">↑ 4%</span></p>
                    </div>
                    <div className="p-3 bg-white/5 rounded-xl border border-white/5 text-center">
                        <p className="text-[9px] text-white/40 uppercase mb-1 font-bold">Irrigation Efficacy</p>
                        <p className="text-lg font-bold text-emerald-glow tracking-tight text-center">ALPHA</p>
                    </div>
                </div>
            </div>
        </motion.div>
    );
};

export default AIBrain;
