
import React, { useState } from 'react';
import { motion, AnimatePresence, useScroll, useTransform } from 'framer-motion';
import { Search, Zap, ChevronRight, AlertCircle, Trophy, User } from 'lucide-react';
import { useNavigate, Link } from 'react-router-dom';
import { playerService } from '../services/api';
import { to64, isValidID } from '../utils/IdUtils';
import { useAuth } from '../context/AuthContext';
import PlaystyleChart from '../components/Player/PlaystyleChart';

const Home = () => {
    const navigate = useNavigate();
    const { user } = useAuth();
    const [searchTerm, setSearchTerm] = useState('');
    const [quickResult, setQuickResult] = useState(null);
    const [searchLoading, setSearchLoading] = useState(false);
    const [searchError, setSearchError] = useState('');
    const [isRadarVisible, setIsRadarVisible] = useState(false);

    const { scrollY } = useScroll();
    const heroOpacity = useTransform(scrollY, [0, 200], [1, 0]);

    const handleSearch = async (e) => {
        if (e) e.preventDefault();
        setSearchError('');
        const trimmed = searchTerm.trim();

        if (!isValidID(trimmed)) {
            setSearchError('Invalid Archive Sequence (ID)');
            return;
        }

        const steamId64 = to64(trimmed);
        setSearchLoading(true);

        try {
            const data = await playerService.getStats(steamId64);
            setQuickResult({ ...data, id64: steamId64 });
        } catch (err) {
            setSearchError('Identity not found in public archives.');
            setQuickResult(null);
        } finally {
            setSearchLoading(false);
        }
    };

    return (
        <div className="min-h-screen relative overflow-hidden bg-dota-dark">
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-black via-dota-dark/95 to-black pointer-events-none" />
                <div className="absolute inset-0 opacity-10 bg-[url('https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/home/heroes_full.jpg')] bg-cover bg-bottom mix-blend-luminosity" />
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-dota-red/5 blur-[120px] rounded-full animate-pulse-slow" />
            </div>

            <section className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-4 pt-20">
                <motion.div style={{ opacity: heroOpacity }} className="mb-12">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-dota-red/10 border border-dota-red/20 text-dota-red text-[10px] font-black uppercase tracking-[0.3em] mb-6"
                    >
                        <Zap size={12} className="fill-dota-red" /> Global Archive Online
                    </motion.div>

                    <h1 className="text-5xl md:text-8xl font-black font-dota text-white tracking-widest mb-4 uppercase italic">
                        Chronicle <span className="text-dota-red">Scanner</span>
                    </h1>
                    <p className="text-gray-500 font-medium tracking-[0.2em] uppercase text-[11px] mb-12">
                        Scan any player identity for instant combat analysis
                    </p>
                </motion.div>

                <div className="w-full max-w-3xl space-y-8">
                    <motion.form
                        onSubmit={handleSearch}
                        className="relative group mt-8 md:mt-0"
                    >
                        <div className="absolute inset-0 bg-dota-red/20 blur-2xl rounded-full opacity-0 group-hover:opacity-40 transition-opacity duration-700" />
                        <div className="relative flex flex-col sm:flex-row items-center bg-black/60 border border-white/10 rounded-2xl overflow-hidden p-2 sm:p-3 backdrop-blur-2xl shadow-2xl hover:border-dota-red/30 transition-all">
                            <div className="flex items-center w-full px-2">
                                <Search className="text-gray-500 group-focus-within:text-dota-red transition-colors hidden xs:block" size={24} />
                                <input
                                    type="text"
                                    placeholder="Enter SteamID (e.g. 1161873382)"
                                    value={searchTerm}
                                    onChange={(e) => setSearchTerm(e.target.value)}
                                    className="w-full bg-transparent border-none outline-none text-white px-4 sm:px-6 py-3 sm:py-4 text-lg sm:text-xl placeholder-gray-800 font-mono tracking-wider"
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={searchLoading}
                                className="w-full sm:w-auto bg-dota-red hover:bg-dota-crimson disabled:bg-gray-800 text-white px-6 sm:px-10 py-4 sm:py-5 rounded-xl font-black transition-all flex items-center justify-center gap-2 uppercase tracking-widest text-[10px] sm:text-[11px]"
                            >
                                {searchLoading ? 'Scanning...' : 'Fetch Summary'}
                            </button>
                        </div>
                        {searchError && (
                            <div className="mt-4 text-red-500 text-[10px] font-bold uppercase tracking-widest flex items-center justify-center gap-2">
                                <AlertCircle size={14} /> {searchError}
                            </div>
                        )}
                    </motion.form>

                    {!user && (
                        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
                            <Link to="/login" className="text-[9px] sm:text-[10px] text-gray-600 hover:text-white uppercase font-black tracking-[0.4em] transition-colors flex items-center justify-center gap-2 px-4 text-center">
                                <User size={14} className="flex-shrink-0" /> Claim Identity to Unlock Deep Analytics
                            </Link>
                        </motion.div>
                    )}

                    <AnimatePresence>
                        {quickResult && (
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0, scale: 0.95 }}
                                className="bg-dota-card/80 border border-white/10 rounded-[2rem] sm:rounded-3xl p-6 sm:p-8 backdrop-blur-3xl shadow-2xl relative overflow-hidden"
                            >
                                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-dota-red to-transparent" />
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10">
                                    <div className="text-left space-y-6">
                                        <div className="flex items-center gap-4 sm:gap-5">
                                            <img
                                                src={quickResult.player_summary?.avatar || quickResult.profile?.avatarfull}
                                                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-white/5 shadow-xl"
                                                alt="Avatar"
                                            />
                                            <div className="min-w-0">
                                                <h3 className="text-xl sm:text-2xl font-black text-white uppercase tracking-tight leading-none mb-2 truncate">
                                                    {quickResult.player_summary?.personaname || quickResult.profile?.personaname}
                                                </h3>
                                                <div className="flex flex-wrap items-center gap-2 sm:gap-3">
                                                    <span className="text-[9px] sm:text-[10px] font-bold text-gray-400 uppercase tracking-widest px-2 py-0.5 bg-white/5 rounded">
                                                        Rank: {quickResult.player_summary?.rank || 'Unknown'}
                                                    </span>
                                                    <span className="text-[9px] sm:text-[10px] font-bold text-dota-green uppercase tracking-widest px-2 py-0.5 bg-dota-green/10 rounded border border-dota-green/20">
                                                        WR: {quickResult.player_summary?.winrate || '0%'}
                                                    </span>
                                                </div>
                                            </div>
                                        </div>
                                        <button
                                            onClick={() => navigate(`/player/${quickResult.id64}`)}
                                            className="w-full bg-white/5 hover:bg-white/10 border border-white/5 py-4 sm:py-5 rounded-xl text-[10px] sm:text-[11px] font-black uppercase tracking-widest transition-all flex items-center justify-center gap-2"
                                        >
                                            In-Depth Analysis <ChevronRight size={14} />
                                        </button>
                                    </div>
                                    <div className="relative h-48 sm:h-64 bg-black/40 rounded-2xl border border-white/5 flex items-center justify-center cursor-pointer group overflow-hidden"
                                        onClick={() => setIsRadarVisible(!isRadarVisible)}>
                                        {!isRadarVisible ? (
                                            <div className="text-center space-y-2">
                                                <Trophy className="mx-auto text-yellow-500/50 group-hover:text-yellow-500 transition-colors" size={28} />
                                                <p className="text-[8px] font-black text-gray-500 uppercase tracking-widest">Toggle Playstyle Radar</p>
                                            </div>
                                        ) : (
                                            <div className="w-full h-full p-2">
                                                <PlaystyleChart data={quickResult.extended_stats?.playstyle_graph || []} isPublic={true} />
                                            </div>
                                        )}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </section>

            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 opacity-30 text-[9px] font-black text-white/40 uppercase tracking-[1em]">
                By <span className="text-dota-red tracking-tight">Suwwer</span>
            </div>
        </div>
    );
};

export default Home;
