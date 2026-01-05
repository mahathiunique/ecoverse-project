import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Camera, Upload, CheckCircle, AlertCircle, FileText, Droplets, Scissors, FlaskConical, Cpu, Search, Binary, X } from 'lucide-react';

const CropAnalysisSection = () => {
    const [analyzing, setAnalyzing] = useState(false);
    const [phase, setPhase] = useState(0); // 0: upload, 1: scanning, 2: processing, 3: finalize
    const [result, setResult] = useState(null);

    const phases = [
        { msg: 'Initializing Neural Engine...', icon: Cpu },
        { msg: 'Scanning Multi-Spectral Data...', icon: Search },
        { msg: 'Processing Pigment Density...', icon: Binary },
        { msg: 'Finalizing Health Report...', icon: CheckCircle }
    ];

    useEffect(() => {
        let interval;
        if (analyzing && phase < phases.length - 1) {
            interval = setInterval(() => {
                setPhase(p => p + 1);
            }, 800);
        } else if (analyzing && phase === phases.length - 1) {
            const issues = [
                { health: 'Warning', issue: 'Mild Nitrogen Deficiency', water: '250L', pesticide: 'None', harvest: '14 days', confidence: 94, care: 'Apply liquid fertilizer in next irrigation cycle.' },
                { health: 'Critical', issue: 'Fungal Pathogen Detected', water: '150L', pesticide: 'Copper Fungicide', harvest: '21 days', confidence: 88, care: 'Immediate isolation and targeted fungicide application required.' },
                { health: 'Optimal', issue: 'Slight Over-Hydration', water: '0L', pesticide: 'None', harvest: '7 days', confidence: 96, care: 'Suspend irrigation for 24h. Soil moisture at peak capacity.' }
            ];
            const randomIssue = issues[Math.floor(Math.random() * issues.length)];

            setTimeout(() => {
                setAnalyzing(false);
                setResult({
                    health: randomIssue.health,
                    issue: randomIssue.issue,
                    recommendation: {
                        water: randomIssue.water,
                        pesticide: randomIssue.pesticide,
                        harvest: randomIssue.harvest,
                        care: randomIssue.care
                    },
                    confidence: randomIssue.confidence
                });
            }, 800);
        }
        return () => clearInterval(interval);
    }, [analyzing, phase]);

    const handleSimulateAnalysis = () => {
        setAnalyzing(true);
        setPhase(0);
        setResult(null);
    };

    return (
        <div className="glass-card border-white/5 overflow-hidden mb-10">
            <div className="grid grid-cols-1 lg:grid-cols-5 h-full min-h-[400px]">
                {/* Upload Side */}
                <div className="lg:col-span-2 p-8 border-r border-white/5 bg-white/[0.02]">
                    <div className="flex items-center gap-3 mb-8">
                        <Camera className="w-6 h-6 text-neon-green" />
                        <h2 className="text-xl font-bold tracking-tight text-white">AI Crop Vision</h2>
                    </div>

                    <div className="space-y-6">
                        <div
                            onClick={handleSimulateAnalysis}
                            className={`border-2 border-dashed rounded-2xl p-10 flex flex-col items-center justify-center gap-4 transition-all cursor-pointer group ${analyzing ? 'border-neon-green/50 bg-neon-green/5 opacity-50 cursor-not-allowed' : 'border-white/10 hover:border-neon-green/30 hover:bg-neon-green/5'
                                }`}
                        >
                            <div className="w-16 h-16 bg-white/5 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Upload className={`w-8 h-8 transition-colors ${analyzing ? 'text-neon-green animate-bounce' : 'text-white/40 group-hover:text-neon-green'}`} />
                            </div>
                            <div className="text-center">
                                <p className="font-bold mb-1 text-white">{analyzing ? 'Analyzing...' : 'Upload Crop Image'}</p>
                                <p className="text-xs text-white/40">JPG, PNG up to 10MB</p>
                            </div>
                        </div>

                        <p className="text-xs text-white/40 leading-relaxed italic text-center">
                            "System uses multi-spectral analysis to detect diseases before they are visible to the human eye."
                        </p>
                    </div>
                </div>

                {/* Results Side */}
                <div className="lg:col-span-3 p-8 relative bg-deep-black/20">
                    <AnimatePresence mode="wait">
                        {analyzing ? (
                            <motion.div
                                key="analyzing"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="h-full flex flex-col items-center justify-center gap-8 py-12"
                            >
                                <div className="relative w-24 h-24">
                                    <div className="absolute inset-0 border-4 border-neon-green/10 rounded-full" />
                                    <motion.div
                                        animate={{ rotate: 360 }}
                                        transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                                        className="absolute inset-0 border-4 border-transparent border-t-neon-green rounded-full shadow-neon"
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <motion.div
                                            key={phase}
                                            initial={{ scale: 0.5, opacity: 0 }}
                                            animate={{ scale: 1, opacity: 1 }}
                                            className="text-neon-green"
                                        >
                                            {React.createElement(phases[phase].icon, { className: "w-8 h-8" })}
                                        </motion.div>
                                    </div>
                                </div>
                                <div className="text-center space-y-2">
                                    <p className="text-lg font-bold font-heading text-white">{phases[phase].msg}</p>
                                    <div className="flex gap-1 justify-center">
                                        {[0, 1, 2, 3].map(i => (
                                            <div key={i} className={`h-1 w-8 rounded-full transition-all duration-500 ${i <= phase ? 'bg-neon-green shadow-neon' : 'bg-white/10'}`} />
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        ) : result ? (
                            <motion.div
                                key="result"
                                initial={{ opacity: 0, x: 20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="space-y-8"
                            >
                                <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 bg-emerald-glow/20 rounded-xl flex items-center justify-center border border-emerald-glow/30">
                                            <CheckCircle className="w-6 h-6 text-emerald-glow" />
                                        </div>
                                        <div>
                                            <h3 className="font-bold text-lg text-white">Biological Assessment Complete</h3>
                                            <p className="text-xs text-emerald-glow font-bold tracking-widest uppercase">AI Confidence Index: {result.confidence}%</p>
                                        </div>
                                    </div>
                                    <button onClick={() => setResult(null)} className="p-2 hover:bg-white/10 rounded-lg text-white/40 hover:text-white transition-all">
                                        <X className="w-5 h-5" />
                                    </button>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <RecommendationCard icon={Droplets} label="Hydration Target" value={result.recommendation.water} color="text-blue-400" />
                                    <RecommendationCard icon={Scissors} label="Suggested Harvest" value={result.recommendation.harvest} color="text-yellow-400" />
                                    <RecommendationCard icon={FlaskConical} label="Pathogen Risk" value={result.recommendation.pesticide} color="text-red-400" />
                                    <RecommendationCard icon={FileText} label="Dominant Anomaly" value={result.issue} color="text-purple-400" />
                                </div>

                                <div className="p-6 bg-white/[0.03] rounded-2xl border border-white/5 relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 p-4 opacity-5 group-hover:opacity-10 transition-opacity">
                                        <Binary className="w-16 h-16 text-white" />
                                    </div>
                                    <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold mb-3 font-heading">AI Agronomist Insights</p>
                                    <p className="text-sm font-medium text-white/80 leading-relaxed italic">
                                        "{result.recommendation.care}"
                                    </p>
                                </div>
                            </motion.div>
                        ) : (
                            <div className="h-full flex flex-col items-center justify-center text-center py-12 relative overflow-hidden">
                                <div className="absolute inset-0 bg-gradient-to-br from-neon-green/5 to-transparent opacity-50" />
                                <motion.div
                                    animate={{ scale: [1, 1.1, 1], opacity: [0.3, 0.6, 0.3] }}
                                    transition={{ duration: 3, repeat: Infinity }}
                                >
                                    <Camera className="w-16 h-16 mb-4 text-white/20" />
                                </motion.div>
                                <p className="max-w-[200px] text-sm font-medium text-white/40 font-heading tracking-wide">Ready for biological scan. <br />Please upload source data.</p>
                            </div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </div>
    );
};

const RecommendationCard = ({ icon: Icon, label, value, color }) => (
    <div className="p-4 bg-white/[0.03] border border-white/5 rounded-2xl hover:border-neon-green/20 hover:bg-white/[0.05] transition-all group">
        <div className="flex items-center gap-2 mb-2">
            <div className={`p-1.5 rounded-lg bg-white/5 ${color} group-hover:scale-110 transition-transform`}>
                <Icon className="w-4 h-4" />
            </div>
            <span className="text-[10px] font-bold uppercase tracking-widest text-white/40">{label}</span>
        </div>
        <p className="text-sm font-bold text-white tracking-tight">{value}</p>
    </div>
);

export default CropAnalysisSection;
