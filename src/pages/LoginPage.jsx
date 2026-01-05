import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Leaf, Lock, Mail, ArrowRight } from 'lucide-react';
import BackgroundWaves from '../components/BackgroundWaves';

const LoginPage = ({ onLogin }) => {
    const [isLogin, setIsLogin] = useState(true);

    return (
        <div className="relative min-h-screen flex items-center justify-center p-6 bg-deep-black overflow-hidden">
            <BackgroundWaves />

            <div className="w-full max-w-5xl grid lg:grid-cols-2 gap-12 items-center z-10">
                {/* Left Side: Branding & Info */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.8 }}
                    className="space-y-8"
                >
                    <div className="flex items-center gap-3">
                        <div className="p-3 bg-emerald-glow/20 rounded-2xl border border-emerald-glow/30 shadow-emerald">
                            <Leaf className="w-8 h-8 text-neon-green" />
                        </div>
                        <h1 className="text-4xl font-bold tracking-tighter text-white">
                            CROP <span className="text-neon-green">QUENCH</span>
                        </h1>
                    </div>

                    <div className="space-y-4">
                        <h2 className="text-5xl lg:text-7xl font-bold leading-tight">
                            Where AI Protects Your <span className="text-emerald-glow">Crops</span> & Future
                        </h2>
                        <p className="text-gray-400 text-lg lg:text-xl max-w-md">
                            “Zero Hunger. Smart Farming. Sustainable Future.”
                        </p>
                    </div>

                    <div className="flex items-center gap-6 pt-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map((i) => (
                                <div key={i} className="w-10 h-10 rounded-full border-2 border-deep-black bg-emerald-glow/20" />
                            ))}
                        </div>
                        <p className="text-sm text-gray-500 italic">
                            Join 500+ Smart Farmers worldwide
                        </p>
                    </div>
                </motion.div>

                {/* Right Side: Auth Form */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 0.6, delay: 0.2 }}
                    className="glass-card p-8 lg:p-12 relative overflow-hidden group"
                >
                    <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-glow/10 blur-3xl -mr-16 -mt-16 group-hover:bg-emerald-glow/20 transition-all" />

                    <div className="mb-8">
                        <h3 className="text-2xl font-bold mb-2">{isLogin ? 'Welcome Back' : 'Create Account'}</h3>
                        <p className="text-gray-400">Enter your credentials to access the grid.</p>
                    </div>

                    <form className="space-y-6" onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400 ml-1">Email Address</label>
                            <div className="relative group">
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-neon-green transition-colors" />
                                <input
                                    type="email"
                                    placeholder="name@farm.com"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/20 transition-all text-white"
                                />
                            </div>
                        </div>

                        <div className="space-y-2">
                            <label className="text-sm font-medium text-gray-400 ml-1">Password</label>
                            <div className="relative group">
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-500 group-focus-within:text-neon-green transition-colors" />
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    className="w-full bg-white/5 border border-white/10 rounded-xl py-4 pl-12 pr-4 outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/20 transition-all text-white"
                                />
                            </div>
                        </div>

                        <button
                            type="submit"
                            className="w-full emerald-gradient py-4 rounded-xl font-bold flex items-center justify-center gap-2 group hover:shadow-emerald transition-all active:scale-[0.98]"
                        >
                            {isLogin ? 'Access Dashboard' : 'Initialize System'}
                            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                        </button>
                    </form>

                    <p className="mt-8 text-center text-gray-500 text-sm">
                        {isLogin ? "Don't have an account?" : "Already have an account?"}
                        <button
                            onClick={() => setIsLogin(!isLogin)}
                            className="ml-2 text-neon-green hover:underline"
                        >
                            {isLogin ? 'Sign up' : 'Sign in'}
                        </button>
                    </p>

                    <div className="mt-12 flex items-center justify-between opacity-50 text-[10px] tracking-widest uppercase text-gray-400">
                        <span>SDG 2: Zero Hunger</span>
                        <div className="h-px bg-white/10 flex-1 mx-4" />
                        <span>SDG 6: Clean Water</span>
                    </div>
                </motion.div>
            </div>
        </div>
    );
};

export default LoginPage;
