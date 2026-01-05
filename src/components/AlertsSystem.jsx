import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertTriangle, Droplets, Thermometer, Zap, X, Check } from 'lucide-react';

const initialAlerts = [
    { id: 1, type: 'critical', title: 'Dry Stress Detected', field: 'Field 4 — South Grove', time: '2m ago', icon: Droplets },
    { id: 2, type: 'warning', title: 'Sudden Moisture Drop', field: 'Field 2 — West Orchard', time: '15m ago', icon: AlertTriangle },
    { id: 3, type: 'info', title: 'Over Irrigation Warning', field: 'Field 1 — North Vineyard', time: '1h ago', icon: Zap },
];

const AlertsSystem = () => {
    const [alerts, setAlerts] = useState(initialAlerts);
    const [resolvedCount, setResolvedCount] = useState(0);

    const resolveAlert = (id) => {
        setAlerts(prev => prev.filter(alert => alert.id !== id));
        setResolvedCount(prev => prev + 1);
    };

    return (
        <div className="glass-card p-6 border-white/5 h-full relative overflow-hidden">
            <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold tracking-tight text-white">Anomaly Alerts</h2>
                <div className="flex items-center gap-2">
                    {resolvedCount > 0 && (
                        <span className="text-[10px] text-neon-green font-bold uppercase tracking-widest bg-neon-green/10 px-2 py-0.5 rounded-full border border-neon-green/20">
                            {resolvedCount} Resolved
                        </span>
                    )}
                    <span className={`px-2 py-0.5 text-white text-[10px] font-bold rounded-full transition-all ${alerts.length > 0 ? 'bg-red-500 animate-pulse shadow-[0_0_10px_rgba(239,68,68,0.5)]' : 'bg-neon-green bg-opacity-50'
                        }`}>
                        {alerts.length} ACTIVE
                    </span>
                </div>
            </div>

            <div className="space-y-4 min-h-[200px]">
                <AnimatePresence mode="popLayout">
                    {alerts.length > 0 ? (
                        alerts.map((alert, index) => (
                            <motion.div
                                key={alert.id}
                                layout
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                exit={{ opacity: 0, scale: 0.95, x: 20 }}
                                transition={{ duration: 0.3 }}
                                className={`p-4 rounded-xl border relative overflow-hidden group hover:scale-[1.02] transition-all cursor-pointer ${alert.type === 'critical' ? 'bg-red-500/10 border-red-500/30' :
                                        alert.type === 'warning' ? 'bg-yellow-500/10 border-yellow-500/30' :
                                            'bg-blue-500/10 border-blue-500/30'
                                    }`}
                            >
                                {/* Glow Sidebar */}
                                <div className={`absolute left-0 top-0 bottom-0 w-1 ${alert.type === 'critical' ? 'bg-red-500' :
                                        alert.type === 'warning' ? 'bg-yellow-500' :
                                            'bg-blue-500'
                                    } shadow-[0_0_10px_currentColor]`} />

                                <div className="flex items-start gap-4">
                                    <div className={`p-2 rounded-lg ${alert.type === 'critical' ? 'text-red-500 bg-red-500/10' :
                                            alert.type === 'warning' ? 'text-yellow-500 bg-yellow-500/10' :
                                                'text-blue-500 bg-blue-500/10'
                                        }`}>
                                        <alert.icon className="w-5 h-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className="flex items-center justify-between mb-1">
                                            <h3 className="text-sm font-bold text-white">{alert.title}</h3>
                                            <span className="text-[10px] text-white/40 font-medium">{alert.time}</span>
                                        </div>
                                        <p className="text-xs text-white/60">{alert.field}</p>
                                    </div>
                                    <button
                                        onClick={() => resolveAlert(alert.id)}
                                        className="opacity-0 group-hover:opacity-100 transition-opacity p-1.5 hover:bg-white/10 rounded-lg text-white/60 hover:text-white"
                                    >
                                        <Check className="w-4 h-4" />
                                    </button>
                                </div>
                            </motion.div>
                        ))
                    ) : (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="flex flex-col items-center justify-center py-10 opacity-40 text-center"
                        >
                            <div className="w-16 h-16 rounded-full bg-neon-green/10 flex items-center justify-center mb-4">
                                <Check className="w-8 h-8 text-neon-green" />
                            </div>
                            <p className="text-sm italic">All anomalies resolved. <br /> Systems operating at peak efficiency.</p>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <button
                onClick={() => { setAlerts(initialAlerts); setResolvedCount(0); }}
                className="w-full mt-6 py-3 border border-white/5 rounded-xl text-xs font-bold uppercase tracking-widest text-white/40 hover:text-white hover:bg-white/5 transition-all"
            >
                {alerts.length === 0 ? 'Restore Alerts' : 'View Alert History'}
            </button>
        </div>
    );
};

export default AlertsSystem;
