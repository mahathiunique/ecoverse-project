import React, { useState } from 'react';
import { MessageSquare, Send, X, Bot, Sparkles, User, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ChatbotAssistant = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [messages, setMessages] = useState([
        { id: 1, type: 'bot', text: "Namaste! I'm QuenchBot. 🌱 I'm here to help you save water and grow stronger crops. How can I assist you today?" }
    ]);
    const [input, setInput] = useState('');

    const handleSend = () => {
        if (!input.trim()) return;

        const userMsg = { id: Date.now(), type: 'user', text: input };
        setMessages(prev => [...prev, userMsg]);
        setInput('');

        // Simulate bot response
        setTimeout(() => {
            const botMsg = { id: Date.now() + 1, type: 'bot', text: "I'll check the sensors for you... Looking at Field 4, I see the moisture is low. I recommend starting the drip irrigation for 20 minutes! 💧" };
            setMessages(prev => [...prev, botMsg]);
        }, 1000);
    };

    return (
        <>
            {/* Floating Toggle Button */}
            <motion.button
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setIsOpen(!isOpen)}
                className={`fixed bottom-8 right-8 w-16 h-16 rounded-full emerald-gradient flex items-center justify-center shadow-emerald z-50 group border-2 border-white/20`}
            >
                <AnimatePresence mode="wait">
                    {isOpen ? (
                        <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
                            <X className="w-8 h-8" />
                        </motion.div>
                    ) : (
                        <motion.div key="open" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
                            <MessageSquare className="w-8 h-8" />
                        </motion.div>
                    )}
                </AnimatePresence>
                <div className="absolute top-0 right-0 w-4 h-4 bg-neon-green rounded-full border-2 border-deep-black shadow-neon" />
            </motion.button>

            {/* Chat Window */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, y: 100, scale: 0.8 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 100, scale: 0.8 }}
                        className="fixed bottom-28 right-8 w-[400px] h-[580px] glass-card z-50 flex flex-col border-emerald-glow/20 shadow-emerald overflow-hidden backdrop-blur-3xl"
                    >
                        {/* Header */}
                        <div className="p-6 emerald-gradient flex items-center gap-4">
                            <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center border border-white/30 backdrop-blur-md">
                                <Bot className="w-7 h-7" />
                            </div>
                            <div className="flex-1">
                                <h3 className="font-bold text-lg leading-none mb-1">QuenchBot AI</h3>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 bg-neon-green rounded-full shadow-neon" />
                                    <span className="text-[10px] uppercase font-bold tracking-widest opacity-70">Always Supportive</span>
                                </div>
                            </div>
                            <button onClick={() => setIsOpen(false)} className="p-2 hover:bg-white/10 rounded-lg transition-colors">
                                <X className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Messages Area */}
                        <div className="flex-1 overflow-y-auto p-6 space-y-6 scrollbar-hide bg-deep-black/30">
                            {messages.map((msg) => (
                                <motion.div
                                    key={msg.id}
                                    initial={{ opacity: 0, x: msg.type === 'bot' ? -10 : 10 }}
                                    animate={{ opacity: 1, x: 0 }}
                                    className={`flex gap-3 ${msg.type === 'user' ? 'flex-row-reverse' : ''}`}
                                >
                                    <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${msg.type === 'bot' ? 'bg-emerald-glow/20 border border-emerald-glow/30' : 'bg-neon-green/20 border border-neon-green/30'
                                        }`}>
                                        {msg.type === 'bot' ? <Sparkles className="w-4 h-4 text-emerald-glow" /> : <User className="w-4 h-4 text-neon-green" />}
                                    </div>
                                    <div className={`max-w-[80%] p-4 rounded-2xl text-sm leading-relaxed ${msg.type === 'bot'
                                        ? 'bg-white/5 border border-white/5 rounded-tl-none text-gray-200'
                                        : 'emerald-gradient rounded-tr-none text-white font-medium shadow-emerald'
                                        }`}>
                                        {msg.text}
                                    </div>
                                </motion.div>
                            ))}
                        </div>

                        {/* Footer / Input */}
                        <div className="p-6 border-t border-white/5 bg-white/[0.02]">
                            <div className="relative group">
                                <input
                                    type="text"
                                    value={input}
                                    onChange={(e) => setInput(e.target.value)}
                                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                                    placeholder="Ask me anything about your farm..."
                                    className="w-full bg-deep-black/50 border border-white/10 rounded-2xl py-4 pl-6 pr-14 outline-none focus:border-neon-green/50 focus:ring-1 focus:ring-neon-green/20 transition-all text-sm"
                                />
                                <button
                                    onClick={handleSend}
                                    className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 emerald-gradient rounded-xl flex items-center justify-center group-focus-within:shadow-emerald transition-all active:scale-95"
                                >
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                            <div className="flex gap-2 mt-4 overflow-x-auto pb-2 scrollbar-hide">
                                {['Check Field 4', 'Irrigation Plan', 'Weather Risk'].map(suggestion => (
                                    <button
                                        key={suggestion}
                                        onClick={() => setInput(suggestion)}
                                        className="whitespace-nowrap px-3 py-1.5 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-gray-500 hover:text-neon-green hover:border-neon-green/20 transition-all"
                                    >
                                        {suggestion}
                                    </button>
                                ))}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
};

export default ChatbotAssistant;
