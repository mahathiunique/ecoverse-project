import React from 'react';
import {
    LayoutDashboard,
    Droplets,
    Wind,
    AlertCircle,
    Camera,
    MessageSquare,
    Settings,
    Bell,
    User,
    Zap
} from 'lucide-react';
import { motion } from 'framer-motion';
import BackgroundDrops from './BackgroundDrops';

const SidebarItem = ({ icon: Icon, label, active, onClick }) => (
    <button
        onClick={onClick}
        className={`w-full flex items-center gap-4 px-4 py-3 rounded-xl transition-all duration-300 group ${active
            ? 'bg-emerald-glow/20 text-neon-green border border-emerald-glow/30 shadow-emerald'
            : 'text-gray-400 hover:bg-white/5 hover:text-white'
            }`}
    >
        <Icon className={`w-5 h-5 transition-transform group-hover:scale-110 ${active ? 'text-neon-green' : ''}`} />
        <span className="font-medium tracking-wide">{label}</span>
        {active && <motion.div layoutId="active" className="ml-auto w-1 h-4 bg-neon-green rounded-full shadow-neon" />}
    </button>
);

const DashboardLayout = ({ children }) => {
    return (
        <div className="relative flex min-h-screen bg-deep-black text-white selection:bg-neon-green/30 overflow-x-hidden">
            <BackgroundDrops />
            {/* Sidebar */}
            <aside className="w-72 border-r border-white/5 p-6 flex flex-col fixed h-full bg-deep-black/50 backdrop-blur-md z-30">
                <div className="flex items-center gap-3 mb-12 px-2">
                    <div className="w-10 h-10 emerald-gradient rounded-xl flex items-center justify-center shadow-emerald">
                        <Droplets className="w-6 h-6 text-white" />
                    </div>
                    <span className="text-xl font-bold tracking-tighter">CROP <span className="text-neon-green">QUENCH</span></span>
                </div>

                <nav className="flex-1 space-y-2">
                    <SidebarItem icon={LayoutDashboard} label="Intelligence" active />
                    <SidebarItem icon={Droplets} label="Hydration" />
                    <SidebarItem icon={Camera} label="Crop Vision" />
                    <SidebarItem icon={MessageSquare} label="AI Assistant" />
                    <SidebarItem icon={AlertCircle} label="Anomalies" />
                </nav>

                <div className="mt-auto pt-6 border-t border-white/5 space-y-4">
                    <div className="glass-card p-4 bg-neon-green/5 border-neon-green/20">
                        <div className="flex items-center gap-2 text-neon-green mb-2">
                            <Zap className="w-4 h-4 fill-neon-green" />
                            <span className="text-xs font-bold uppercase tracking-widest">System Live</span>
                        </div>
                        <p className="text-[10px] text-gray-500 leading-relaxed">
                            AI Core is monitoring 4 fields with 98% confidence.
                        </p>
                    </div>
                    <SidebarItem icon={Settings} label="Settings" />
                </div>
            </aside>

            {/* Main Content Area */}
            <main className="flex-1 ml-72">
                {/* Top Bar */}
                <header className="h-20 border-b border-white/5 px-8 flex items-center justify-between sticky top-0 bg-deep-black/80 backdrop-blur-lg z-20">
                    <div>
                        <h2 className="text-sm font-medium text-gray-400 uppercase tracking-[0.2em]">Project Alpha</h2>
                        <p className="text-lg font-bold">Main Dashboard</p>
                    </div>

                    <div className="flex items-center gap-6">
                        <button className="relative p-2 text-gray-400 hover:text-white transition-colors">
                            <Bell className="w-5 h-5" />
                            <span className="absolute top-2 right-2 w-2 h-2 bg-neon-green rounded-full shadow-neon" />
                        </button>

                        <div className="h-8 w-px bg-white/10" />

                        <button className="flex items-center gap-3 px-3 py-1.5 rounded-full border border-white/10 hover:border-white/20 transition-all bg-white/5 group">
                            <div className="w-8 h-8 rounded-full bg-emerald-glow/20 flex items-center justify-center">
                                <User className="w-4 h-4 text-neon-green" />
                            </div>
                            <span className="text-sm font-medium group-hover:text-neon-green transition-colors">Mahathi M.</span>
                        </button>
                    </div>
                </header>

                {/* Dash Content */}
                <div className="p-8">
                    {children}
                </div>
            </main>
        </div>
    );
};

export default DashboardLayout;
