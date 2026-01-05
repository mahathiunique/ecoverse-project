import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, CloudRain, Wind, Droplets, CloudLightning, Thermometer } from 'lucide-react';

const forecast = [
    { day: 'MON', icon: Sun, temp: 24, humidity: '42%', wind: '12 km/h', rain: '20%', feels: '26°C', color: 'text-yellow-400' },
    { day: 'TUE', icon: CloudRain, temp: 21, humidity: '65%', wind: '18 km/h', rain: '80%', feels: '19°C', color: 'text-blue-400' },
    { day: 'WED', icon: CloudLightning, temp: 19, humidity: '72%', wind: '22 km/h', rain: '95%', feels: '17°C', color: 'text-purple-400' },
    { day: 'THU', icon: Sun, temp: 25, humidity: '38%', wind: '10 km/h', rain: '10%', feels: '27°C', color: 'text-yellow-400' },
    { day: 'FRI', icon: Sun, temp: 27, humidity: '35%', wind: '8 km/h', rain: '5%', feels: '29°C', color: 'text-yellow-400' },
];

const WeatherPanel = () => {
    const [selectedDay, setSelectedDay] = useState(forecast[0]);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="glass-card p-6 h-full border-white/5 relative"
        >
            <div className="flex items-center justify-between mb-8">
                <h2 className="text-xl font-bold tracking-tight text-white">Weather Intelligence</h2>
                <div className="p-2 bg-blue-500/10 rounded-lg">
                    <selectedDay.icon className={`w-5 h-5 ${selectedDay.color}`} />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
                <div className="flex items-center gap-6">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={selectedDay.day}
                            initial={{ scale: 0.5, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            exit={{ scale: 0.5, opacity: 0 }}
                        >
                            <selectedDay.icon className={`w-16 h-16 ${selectedDay.color} drop-shadow-[0_0_15px_currentColor]`} />
                        </motion.div>
                    </AnimatePresence>
                    <div>
                        <p className="text-4xl font-bold font-heading text-white">{selectedDay.temp}°C</p>
                        <p className="text-sm text-white/40">{selectedDay.day}, Salem Cluster</p>
                    </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    <WeatherStat icon={Droplets} label="Humidity" value={selectedDay.humidity} color="text-cyan-400" />
                    <WeatherStat icon={Wind} label="Wind Speed" value={selectedDay.wind} color="text-slate-400" />
                    <WeatherStat icon={CloudRain} label="Rain Chance" value={selectedDay.rain} color="text-blue-400" />
                    <WeatherStat icon={Thermometer} label="Feels Like" value={selectedDay.feels} color="text-orange-400" />
                </div>
            </div>

            <div className="mt-8 pt-6 border-t border-white/5">
                <p className="text-[10px] font-bold uppercase tracking-widest text-white/40 mb-4 font-heading">5-Day Outlook</p>
                <div className="flex justify-between">
                    {forecast.map((item) => (
                        <button
                            key={item.day}
                            onClick={() => setSelectedDay(item)}
                            className={`flex flex-col items-center gap-2 group transition-all p-2 rounded-xl border border-transparent ${selectedDay.day === item.day ? 'bg-white/5 border-white/10' : 'hover:bg-white/5'
                                }`}
                        >
                            <span className={`text-[10px] font-bold transition-colors ${selectedDay.day === item.day ? 'text-neon-green' : 'text-white/40 group-hover:text-white'
                                }`}>
                                {item.day}
                            </span>
                            <item.icon className={`w-5 h-5 ${selectedDay.day === item.day ? item.color : 'text-white/60'}`} />
                            <span className="text-sm font-bold text-white">{item.temp}°</span>
                        </button>
                    ))}
                </div>
            </div>
        </motion.div>
    );
};

const WeatherStat = ({ icon: Icon, label, value, color }) => (
    <div className="p-3 bg-white/5 rounded-xl border border-white/5 hover:bg-white/10 transition-all">
        <div className="flex items-center gap-2 text-[10px] font-bold uppercase tracking-widest text-white/40 mb-1">
            <Icon className={`w-3 h-3 ${color}`} />
            {label}
        </div>
        <div className="text-sm font-bold text-white">{value}</div>
    </div>
);

export default WeatherPanel;
