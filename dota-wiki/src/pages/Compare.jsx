import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { playerService } from '../services/api';
import { useAuth } from '../context/AuthContext';
import { to64, isValidID } from '../utils/IdUtils';
import { DualCombatRadar } from '../components/Player/ProfileCharts';
import { Search, Users, Swords, AlertCircle, TrendingUp, Shield, Zap, Target } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Compare = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    const [id1, setId1] = useState('');
    const [id2, setId2] = useState('');

    const [data1, setData1] = useState(null);
    const [data2, setData2] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        if (!user) navigate('/login');
    }, [user, navigate]);

    const handleCompare = async (e) => {
        e.preventDefault();
        setError('');

        if (!isValidID(id1) || !isValidID(id2)) {
            setError('Please enter valid SteamIDs for both subjects.');
            return;
        }

        const sid1 = to64(id1);
        const sid2 = to64(id2);

        if (sid1 === sid2) {
            setError('Cannot compare an archive with itself. Provide a unique secondary ID.');
            return;
        }

        setLoading(true);
        try {
            const [res1, res2] = await Promise.all([
                playerService.getStats(sid1),
                playerService.getStats(sid2)
            ]);

            setData1(res1);
            setData2(res2);
        } catch (err) {
            setError('Failed to retrieve combat scrolls for one or both subjects.');
        } finally {
            setLoading(false);
        }
    };

    const ComparisonCard = ({ title, val1, val2, unit = '' }) => {
        const num1 = parseFloat(val1) || 0;
        const num2 = parseFloat(val2) || 0;
        return (
            <div className="bg-black/40 border border-white/5 p-6 rounded-2xl flex flex-col gap-4">
                <p className="text-[10px] text-gray-500 font-black uppercase tracking-[0.2em]">{title}</p>
                <div className="flex items-center justify-between gap-4">
                    <div className={`text-xl font-black ${num1 >= num2 ? 'text-dota-red' : 'text-gray-400'}`}>
                        {val1}{unit}
                    </div>
                    <div className="w-[1px] h-8 bg-white/10" />
                    <div className={`text-xl font-black ${num2 >= num1 ? 'text-blue-400' : 'text-gray-400'}`}>
                        {val2}{unit}
                    </div>
                </div>
                <div className="relative h-1.5 bg-white/5 rounded-full overflow-hidden flex">
                    <div className="h-full bg-dota-red transition-all duration-500" style={{ width: `${(num1 / (num1 + num2 || 1)) * 100}%` }} />
                    <div className="h-full bg-blue-500 transition-all duration-500" style={{ width: `${(num2 / (num1 + num2 || 1)) * 100}%` }} />
                </div>
            </div>
        );
    };

    return (
        <div className="min-h-screen bg-dota-dark py-20 px-6">
            <div className="container mx-auto max-w-6xl space-y-12">
                <div className="text-center space-y-4">
                    <motion.div initial={{ y: -20, opacity: 0 }} animate={{ y: 0, opacity: 1 }} className="inline-block p-4 rounded-3xl bg-dota-red/10 border border-dota-red/20 mb-4">
                        <Swords className="text-dota-red" size={32} />
                    </motion.div>
                    <h1 className="text-5xl font-dota text-white uppercase italic tracking-widest">Archive <span className="text-dota-red">Duel</span></h1>
                    <p className="text-gray-500 text-xs font-black uppercase tracking-[0.3em]">Synching two identities for deep combat cross-referencing.</p>
                </div>

                <form onSubmit={handleCompare} className="grid grid-cols-1 md:grid-cols-12 gap-6 items-end bg-dota-card/50 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] border border-white/5 backdrop-blur-3xl shadow-2xl">
                    <div className="md:col-span-5 space-y-2">
                        <label className="text-[10px] text-gray-400 uppercase font-black tracking-widest ml-2">Primary Subject ID</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="ID64 / ID32"
                                value={id1}
                                onChange={e => setId1(e.target.value)}
                                className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-dota-red/40 transition-all"
                            />
                            <Users className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700" size={18} />
                        </div>
                    </div>

                    <div className="md:col-span-2 flex justify-center pb-0 sm:pb-4">
                        <div className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center font-dota text-gray-600 italic">VS</div>
                    </div>

                    <div className="md:col-span-5 space-y-2">
                        <label className="text-[10px] text-gray-400 uppercase font-black tracking-widest ml-2">Opposing Subject ID</label>
                        <div className="relative">
                            <input
                                type="text"
                                placeholder="ID64 / ID32"
                                value={id2}
                                onChange={e => setId2(e.target.value)}
                                className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-blue-500/40 transition-all"
                            />
                            <Users className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-700" size={18} />
                        </div>
                    </div>

                    <div className="md:col-span-12 mt-4">
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full bg-white text-black hover:bg-dota-red hover:text-white font-black py-4 sm:py-5 rounded-2xl transition-all shadow-xl uppercase tracking-[0.4em] sm:tracking-[0.5em] text-[10px] sm:text-[11px] flex items-center justify-center gap-3 active:scale-95"
                        >
                            {loading ? (
                                <>
                                    <div className="w-4 h-4 border-2 border-black/30 border-t-black rounded-full animate-spin" />
                                    Parsing Scrolls...
                                </>
                            ) : (
                                <>
                                    <Search size={18} /> Initialize Comparison
                                </>
                            )}
                        </button>
                    </div>
                </form>

                <AnimatePresence>
                    {error && (
                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            exit={{ opacity: 0 }}
                            className="bg-red-500/10 border border-red-500/20 p-6 rounded-2xl text-red-500 text-[10px] font-black uppercase tracking-widest flex items-center gap-4"
                        >
                            <AlertCircle size={20} /> {error}
                        </motion.div>
                    )}
                </AnimatePresence>

                {data1 && data2 && (
                    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="space-y-12">
                        {/* Summary Header */}
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-12">
                            <div className="flex items-center gap-4 sm:gap-6 bg-dota-card/30 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border-l-4 border-dota-red">
                                <img src={data1.player_summary.avatar} className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-dota-red/40" />
                                <div>
                                    <h2 className="text-xl sm:text-2xl font-dota text-white uppercase italic">{data1.player_summary.personaname}</h2>
                                    <p className="text-dota-red text-[10px] font-black uppercase tracking-widest mt-1">Rank: {data1.player_summary.rank}</p>
                                </div>
                            </div>
                            <div className="flex flex-row-reverse md:flex-row items-center gap-4 sm:gap-6 bg-dota-card/30 p-6 sm:p-8 rounded-[1.5rem] sm:rounded-[2rem] border-r-4 border-blue-500 justify-end md:justify-end text-right">
                                <div className="text-left md:text-right">
                                    <h2 className="text-xl sm:text-2xl font-dota text-white uppercase italic">{data2.player_summary.personaname}</h2>
                                    <p className="text-blue-400 text-[10px] font-black uppercase tracking-widest mt-1">Rank: {data2.player_summary.rank}</p>
                                </div>
                                <img src={data2.player_summary.avatar} className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl border-2 border-blue-500/40" />
                            </div>
                        </div>

                        {/* Radar Comparison */}
                        <DualCombatRadar
                            player1={{ name: data1.player_summary.personaname, data: data1.extended_stats.playstyle_graph }}
                            player2={{ name: data2.player_summary.personaname, data: data2.extended_stats.playstyle_graph }}
                        />

                        {/* Stats Duel */}
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                            <ComparisonCard title="Win Rate" val1={data1.player_summary.winrate} val2={data2.player_summary.winrate} unit="" />
                            <ComparisonCard title="Archive KDA" val1={data1.extended_stats.lifetime_stats.kda} val2={data2.extended_stats.lifetime_stats.kda} />
                            <ComparisonCard title="Matches Bound" val1={data1.player_summary.win + data1.player_summary.lose} val2={data2.player_summary.win + data2.player_summary.lose} />
                            <ComparisonCard title="Avg Efficiency (GPM)" val1={data1.extended_stats.performance.avg_gpm} val2={data2.extended_stats.performance.avg_gpm} />
                            <ComparisonCard title="Avg Potency (XPM)" val1={data1.extended_stats.performance.avg_xpm} val2={data2.extended_stats.performance.avg_xpm} />
                            <ComparisonCard title="Archive Rampages" val1={data1.extended_stats.lifetime_stats.rampages} val2={data2.extended_stats.lifetime_stats.rampages} />
                        </div>
                    </motion.div>
                )}
            </div>
        </div>
    );
};

export default Compare;
