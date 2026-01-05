import React, { useState, useEffect } from 'react';
import {
    AreaChart,
    Area,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
    ResponsiveContainer,
    BarChart,
    Bar,
    Cell
} from 'recharts';
import { motion } from 'framer-motion';
import db from '../data/db.json';
import { calculateSavings } from '../utils/IntelligenceEngine';

const efficiencyData = [
    { name: 'Water Used', value: 420 },
    { name: 'Target', value: 380 },
    { name: 'Saved', value: 120 },
];

const AnalyticsSection = () => {
    const [chartData, setChartData] = useState([]);
    const [savings, setSavings] = useState({ liters: 0, percent: 0 });

    useEffect(() => {
        // Hydrate charts with DB history
        const fieldHistory = db.fields[0].history.map(item => ({
            ...item,
            consumption: Math.floor(Math.random() * 200 + 100)
        }));
        setChartData(fieldHistory);

        // Calculate actual savings
        const s = calculateSavings(420, 650); // Using baseline 650
        setSavings(s);
    }, []);

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-10">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card p-6 border-white/5"
            >
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-bold tracking-tight text-white">Field Analysis Trend</h2>
                    <div className="flex items-center gap-4 text-[10px] font-bold uppercase tracking-widest text-white/40">
                        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-neon-green" /> Moisture %</div>
                        <div className="flex items-center gap-1.5"><span className="w-2 h-2 rounded-full bg-blue-500" /> Absorption</div>
                    </div>
                </div>

                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={chartData}>
                            <defs>
                                <linearGradient id="colorMoisture" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#39FF14" stopOpacity={0.3} />
                                    <stop offset="95%" stopColor="#39FF14" stopOpacity={0} />
                                </linearGradient>
                                <linearGradient id="colorUsage" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.2} />
                                    <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
                            <XAxis dataKey="time" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip
                                contentStyle={{ backgroundColor: '#050505', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '12px' }}
                                itemStyle={{ color: '#fff' }}
                            />
                            <Area type="monotone" dataKey="moisture" stroke="#39FF14" strokeWidth={3} fillOpacity={1} fill="url(#colorMoisture)" isAnimationActive={true} />
                            <Area type="monotone" dataKey="consumption" stroke="#3b82f6" strokeWidth={2} fillOpacity={1} fill="url(#colorUsage)" isAnimationActive={true} />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </motion.div>

            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="glass-card p-6 border-white/5"
            >
                <div className="flex items-center justify-between mb-8">
                    <h2 className="text-xl font-bold tracking-tight text-white">Resource Efficiency</h2>
                    <span className="text-xs text-neon-green font-bold bg-neon-green/10 px-2 py-1 rounded">
                        +{savings.percent}% Optimization
                    </span>
                </div>

                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={efficiencyData}>
                            <CartesianGrid strokeDasharray="3 3" stroke="#ffffff08" vertical={false} />
                            <XAxis dataKey="name" stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                            <YAxis stroke="#666" fontSize={10} tickLine={false} axisLine={false} />
                            <Tooltip cursor={{ fill: '#ffffff05' }} contentStyle={{ backgroundColor: '#050505', border: '1px solid #ffffff10', borderRadius: '12px', fontSize: '12px' }} />
                            <Bar dataKey="value" radius={[10, 10, 0, 0]} barSize={40}>
                                {efficiencyData.map((entry, index) => (
                                    <Cell key={index} fill={index === 2 ? '#39FF14' : index === 1 ? '#50C878' : '#3b82f6'} />
                                ))}
                            </Bar>
                        </BarChart>
                    </ResponsiveContainer>
                </div>

                <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="flex flex-col gap-1">
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Total Water Saved</p>
                        <p className="text-2xl font-bold text-white">{savings.liters} L</p>
                        <div className="h-1 bg-white/5 rounded-full mt-1">
                            <div className="h-full bg-emerald-glow w-[65%] rounded-full shadow-emerald" />
                        </div>
                    </div>
                    <div className="flex flex-col gap-1">
                        <p className="text-[10px] text-white/40 uppercase tracking-widest font-bold">Sustainability Rating</p>
                        <p className="text-2xl font-bold text-neon-green">ELITE</p>
                        <div className="h-1 bg-white/5 rounded-full mt-1">
                            <div className="h-full bg-neon-green w-full rounded-full shadow-neon" />
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default AnalyticsSection;
