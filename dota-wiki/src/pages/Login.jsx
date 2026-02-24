
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { Shield, AlertCircle, Zap, Mail, Lock, Key, Ghost, ArrowLeft, User, Eye, EyeOff, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = () => {
    const { login, register, getSecurityQuestion, confirmReset } = useAuth();
    const navigate = useNavigate();
    const [mode, setMode] = useState('login'); // 'login', 'register', 'reset'
    const [resetStep, setResetStep] = useState(1);
    const [challengeQuestion, setChallengeQuestion] = useState('');

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [username, setUsername] = useState('');
    const [steamId, setSteamId] = useState('');
    const [secAnswer, setSecAnswer] = useState('');

    const [showPass, setShowPass] = useState(false);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [localError, setLocalError] = useState('');
    const [successMsg, setSuccessMsg] = useState('');

    useEffect(() => {
        const savedEmail = localStorage.getItem('last_archive_email');
        if (savedEmail) setEmail(savedEmail);
    }, []);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLocalError('');
        setSuccessMsg('');

        if (mode === 'register' && password !== confirmPassword) {
            setLocalError('Passwords do not match');
            return;
        }

        setIsSubmitting(true);
        localStorage.setItem('last_archive_email', email);

        try {
            if (mode === 'login') {
                await login(email, password);
                navigate('/');
            } else if (mode === 'register') {
                await register(email, password, steamId, username);
                setSuccessMsg('Identity bound. Welcome to the archives.');
                setTimeout(() => navigate('/'), 1500);
            } else if (mode === 'reset') {
                if (resetStep === 1) {
                    const question = await getSecurityQuestion(email);
                    setChallengeQuestion(question);
                    setResetStep(2);
                } else {
                    await confirmReset(email, secAnswer, password);
                    setSuccessMsg('Archives Updated. You may now login with the new key.');
                    setMode('login');
                    setResetStep(1);
                }
            }
        } catch (err) {
            setLocalError(err.message);
        } finally {
            setIsSubmitting(false);
        }
    };

    const containerVariants = {
        hidden: { opacity: 0, y: 20 },
        visible: { opacity: 1, y: 0, transition: { duration: 0.5, staggerChildren: 0.1 } },
        exit: { opacity: 0, y: -20, transition: { duration: 0.3 } }
    };

    const itemVariants = {
        hidden: { opacity: 0, x: -10 },
        visible: { opacity: 1, x: 0 }
    };

    return (
        <div className="min-h-screen bg-dota-dark relative flex items-center justify-center overflow-hidden py-20 px-4">
            {/* Background elements */}
            <div className="fixed inset-0 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/home/heroes_full.jpg')] bg-cover bg-center opacity-5 grayscale" />
                <div className="absolute inset-0 bg-gradient-to-b from-dota-dark/60 via-dota-dark to-dota-dark" />
                <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-dota-red/5 blur-[120px] rounded-full animate-pulse-slow" />
                <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-blue-500/5 blur-[120px] rounded-full animate-pulse-slow" />
            </div>

            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="relative z-10 bg-dota-card/80 border border-white/5 p-8 md:p-12 rounded-[2.5rem] shadow-2xl max-w-lg w-full backdrop-blur-3xl overflow-hidden"
            >
                {/* Decorative top line */}
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-dota-red to-transparent opacity-50" />

                <div className="text-center mb-10">
                    <motion.div variants={itemVariants} className="inline-block p-4 rounded-3xl bg-dota-red/10 border border-dota-red/20 mb-6 group-hover:scale-110 transition-transform">
                        <Shield className="text-dota-red" size={32} />
                    </motion.div>
                    <motion.h1 variants={itemVariants} className="text-4xl font-dota text-white uppercase tracking-widest italic mb-2">
                        {mode === 'login' ? 'Access' : mode === 'register' ? 'Registry' : 'Recovery'} <span className="text-dota-red">Portal</span>
                    </motion.h1>
                    <motion.p variants={itemVariants} className="text-gray-500 text-[10px] font-black uppercase tracking-[0.4em]">
                        {mode === 'login' ? 'Authenticating Identity' : mode === 'register' ? 'Creating New Archive' : 'Restoring Security Key'}
                    </motion.p>
                </div>

                {/* Main Auth Toggle */}
                {mode !== 'reset' && (
                    <div className="flex bg-black/40 p-1.5 rounded-2xl mb-10 border border-white/5">
                        <button
                            onClick={() => { setMode('login'); setLocalError(''); setSuccessMsg(''); }}
                            className={`flex-1 py-3.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${mode === 'login' ? 'bg-dota-red text-white shadow-xl translate-z-0' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            Sign In
                        </button>
                        <button
                            onClick={() => { setMode('register'); setLocalError(''); setSuccessMsg(''); }}
                            className={`flex-1 py-3.5 text-[10px] font-black uppercase tracking-widest rounded-xl transition-all duration-300 ${mode === 'register' ? 'bg-dota-red text-white shadow-xl' : 'text-gray-500 hover:text-gray-300'}`}
                        >
                            Register
                        </button>
                    </div>
                )}

                <AnimatePresence mode="wait">
                    {localError && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="mb-8 bg-red-400/10 border border-red-500/30 p-5 rounded-2xl flex items-center gap-4 text-red-400 text-[11px] font-bold uppercase tracking-widest shadow-lg"
                        >
                            <AlertCircle size={18} className="flex-shrink-0" /> {localError}
                        </motion.div>
                    )}

                    {successMsg && (
                        <motion.div
                            initial={{ opacity: 0, y: -10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0, scale: 0.95 }}
                            className="mb-8 bg-green-400/10 border border-green-500/30 p-5 rounded-2xl flex items-center gap-4 text-green-400 text-[11px] font-bold uppercase tracking-widest shadow-lg"
                        >
                            <CheckCircle2 size={18} className="flex-shrink-0" /> {successMsg}
                        </motion.div>
                    )}
                </AnimatePresence>

                <form onSubmit={handleSubmit} className="space-y-6">
                    <div className="grid grid-cols-1 gap-6">
                        {mode === 'register' && (
                            <motion.div variants={itemVariants} className="group">
                                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-1 mb-2 block group-focus-within:text-dota-red transition-colors">Username</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="Archivist Name"
                                        value={username}
                                        onChange={(e) => setUsername(e.target.value)}
                                        className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-800 outline-none focus:border-dota-red/40 focus:ring-1 focus:ring-dota-red/20 transition-all text-sm pl-12"
                                    />
                                    <User className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-dota-red/60 transition-colors" size={18} />
                                </div>
                            </motion.div>
                        )}

                        <motion.div variants={itemVariants} className="group">
                            <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-1 mb-2 block group-focus-within:text-dota-red transition-colors">Email Address</label>
                            <div className="relative">
                                <input
                                    type="email"
                                    placeholder="your@email.com"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-800 outline-none focus:border-dota-red/40 focus:ring-1 focus:ring-dota-red/20 transition-all text-sm pl-12"
                                    required
                                />
                                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-dota-red/60 transition-colors" size={18} />
                            </div>
                        </motion.div>

                        {mode === 'register' && (
                            <motion.div variants={itemVariants} className="group">
                                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-1 mb-2 block group-focus-within:text-dota-red transition-colors">Steam ID (Optional)</label>
                                <div className="relative">
                                    <input
                                        type="text"
                                        placeholder="SteamID32 or ID64"
                                        value={steamId}
                                        onChange={(e) => setSteamId(e.target.value)}
                                        className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-800 outline-none focus:border-dota-red/40 focus:ring-1 focus:ring-dota-red/20 transition-all text-sm pl-12 font-mono"
                                    />
                                    <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-dota-red/60 transition-colors" size={18} />
                                    <div className="absolute right-4 top-1/2 -translate-y-1/2 flex items-center gap-2 pointer-events-none">
                                        <div className="w-1.5 h-1.5 rounded-full bg-dota-red/40 shadow-[0_0_8px_rgba(239,68,68,0.4)]" />
                                    </div>
                                </div>
                                <p className="text-[9px] text-gray-700 mt-2 ml-1 font-medium italic">Links your combat history to the archive automatically.</p>
                            </motion.div>
                        )}

                        <motion.div variants={itemVariants} className="group">
                            <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-1 mb-2 block group-focus-within:text-dota-red transition-colors">Password</label>
                            <div className="relative">
                                <input
                                    type={showPass ? "text" : "password"}
                                    placeholder="••••••••"
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-800 outline-none focus:border-dota-red/40 focus:ring-1 focus:ring-dota-red/20 transition-all text-sm pl-12"
                                    required
                                />
                                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-dota-red/60 transition-colors" size={18} />
                                <button
                                    type="button"
                                    onClick={() => setShowPass(!showPass)}
                                    className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700 hover:text-gray-400 transition-colors"
                                >
                                    {showPass ? <EyeOff size={18} /> : <Eye size={18} />}
                                </button>
                            </div>
                        </motion.div>

                        {mode === 'register' && (
                            <motion.div initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} className="group">
                                <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-1 mb-2 block group-focus-within:text-dota-red transition-colors">Confirm Password</label>
                                <div className="relative">
                                    <input
                                        type={showPass ? "text" : "password"}
                                        placeholder="••••••••"
                                        value={confirmPassword}
                                        onChange={(e) => setConfirmPassword(e.target.value)}
                                        className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-800 outline-none focus:border-dota-red/40 focus:ring-1 focus:ring-dota-red/20 transition-all text-sm pl-12"
                                        required
                                    />
                                    <Shield className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-700 group-focus-within:text-dota-red/60 transition-colors" size={18} />
                                </div>
                            </motion.div>
                        )}

                        {mode === 'reset' && resetStep === 2 && (
                            <motion.div variants={itemVariants} className="space-y-6">
                                <div className="bg-yellow-500/10 border border-yellow-500/20 p-6 rounded-2xl space-y-3">
                                    <p className="text-[9px] text-yellow-500/60 font-black uppercase tracking-widest">Identify Yourself:</p>
                                    <p className="text-sm text-white font-medium italic">"{challengeQuestion}"</p>
                                </div>
                                <div className="group">
                                    <label className="text-[10px] text-gray-500 uppercase tracking-widest font-black ml-1 mb-2 block">Your Secret Answer</label>
                                    <input
                                        type="text"
                                        placeholder="Entry decrypted answer..."
                                        value={secAnswer}
                                        onChange={(e) => setSecAnswer(e.target.value)}
                                        className="w-full bg-black/60 border border-white/10 rounded-2xl px-5 py-4 text-white placeholder-gray-800 outline-none focus:border-dota-red/40 transition-all text-sm"
                                        required
                                    />
                                </div>
                            </motion.div>
                        )}
                    </div>

                    <motion.button
                        variants={itemVariants}
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full bg-dota-red hover:bg-dota-crimson disabled:bg-gray-800 text-white font-black py-5 rounded-[1.25rem] transition-all shadow-2xl uppercase tracking-[0.4em] text-[11px] mt-8 flex items-center justify-center gap-3"
                    >
                        {isSubmitting ? (
                            <>
                                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                Processing...
                            </>
                        ) : (
                            <>
                                <Zap size={16} className="fill-current" />
                                {mode === 'login' ? 'Restore Session' : mode === 'register' ? 'Initialize Registry' : resetStep === 1 ? 'Find Question' : 'Complete Reset'}
                            </>
                        )}
                    </motion.button>

                    <div className="flex flex-col gap-4 mt-8">
                        {mode === 'login' && (
                            <motion.button
                                variants={itemVariants}
                                type="button"
                                onClick={() => setMode('reset')}
                                className="text-[9px] text-gray-600 hover:text-white uppercase font-black tracking-widest transition-colors"
                            >
                                Lost Secret Key? Use Recovery Secret
                            </motion.button>
                        )}

                        {mode !== 'login' && (
                            <motion.button
                                variants={itemVariants}
                                type="button"
                                onClick={() => { setMode('login'); setResetStep(1); }}
                                className="text-[9px] text-gray-600 hover:text-white uppercase font-black tracking-widest transition-colors flex items-center justify-center gap-3"
                            >
                                <ArrowLeft size={12} /> Back to Entry Point
                            </motion.button>
                        )}
                    </div>
                </form>
            </motion.div>

            {/* Footer note */}
            <div className="fixed bottom-8 left-0 right-0 text-center z-10">
                <p className="text-[9px] text-gray-700 font-black uppercase tracking-[0.8em]">Secure Access Protocol • v4.2.0</p>
            </div>
        </div>
    );
};

export default Login;
