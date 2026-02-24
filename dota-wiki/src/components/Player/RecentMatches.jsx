import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDota } from '../../context/DotaContext';
import { getAssetUrl, PLACEHOLDER_IMG } from '../../utils/AssetUtils';

const RecentMatches = ({ matches, limit = 50 }) => {
    const { getHeroById, loading: syncLoading } = useDota();

    if (syncLoading && (!matches || matches.length === 0)) {
        return (
            <div className="bg-dota-card p-10 rounded-xl border border-white/10 mt-6 text-center">
                <div className="w-8 h-8 border-4 border-dota-blue border-t-transparent rounded-full animate-spin mx-auto mb-4" />
                <p className="text-gray-500 font-dota text-xs tracking-widest uppercase">Synchronizing battle records...</p>
            </div>
        );
    }

    return (
        <div className="bg-dota-card p-6 rounded-xl border border-white/10 mt-6 shadow-2xl">
            <h3 className="text-xl font-dota text-white mb-6 flex items-center gap-2">
                <span className="w-1 h-6 bg-dota-blue block" />
                RECENT ACTIVITY
            </h3>

            <div className="overflow-x-auto">
                <table className="w-full text-left">
                    <thead>
                        <tr className="text-gray-500 text-[10px] uppercase tracking-widest border-b border-white/5 font-bold">
                            <th className="pb-4 px-4">Hero Information</th>
                            <th className="pb-4 px-4">Match Outcome</th>
                            <th className="pb-4 px-4">K / D / A</th>
                            <th className="pb-4 px-4">Efficiency</th>
                        </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                        <AnimatePresence>
                            {matches && matches.length > 0 ? (
                                matches.slice(0, limit).map((match, index) => {
                                    const hero = getHeroById(match.hero_id);
                                    const isWin = (match.player_slot < 128 && match.radiant_win) || (match.player_slot >= 128 && !match.radiant_win);

                                    // Construct CDN image
                                    const heroImg = getAssetUrl(hero?.name);

                                    return (
                                        <motion.tr
                                            key={match.match_id || index}
                                            initial={{ opacity: 0, x: -10 }}
                                            animate={{ opacity: 1, x: 0 }}
                                            transition={{ delay: index * 0.05 }}
                                            className="hover:bg-white/5 transition-colors group"
                                        >
                                            <td className="py-4 px-4">
                                                <Link to={`/hero/${match.hero_id}`} className="flex items-center gap-4 group/hero hover:opacity-80 transition-opacity">
                                                    <div className="w-14 h-8 bg-black rounded border border-white/10 overflow-hidden shadow-inner">
                                                        <img
                                                            src={heroImg}
                                                            alt={hero?.name}
                                                            className="w-full h-full object-cover transition-transform group-hover/hero:scale-110"
                                                            onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                                                        />
                                                    </div>
                                                    <div>
                                                        <span className="font-bold text-gray-200 group-hover/hero:text-dota-red transition-colors block leading-none mb-1">
                                                            {hero?.name || `Hero ${match.hero_id}`}
                                                        </span>
                                                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{hero?.attack_type || "N/A"}</span>
                                                    </div>
                                                </Link>
                                            </td>

                                            <td className="py-4 px-4">
                                                <div className={`inline-flex items-center px-3 py-1 rounded-full text-[10px] font-bold tracking-tighter ${isWin ? 'bg-green-500/10 text-green-500 border border-green-500/20' : 'bg-red-500/10 text-red-500 border border-red-500/20'}`}>
                                                    {isWin ? 'VICTORY' : 'DEFEAT'}
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 font-mono text-sm">
                                                <div className="flex items-center gap-2">
                                                    <span className="text-white font-bold">{match.kills}</span>
                                                    <span className="text-gray-600">/</span>
                                                    <span className="text-red-500 font-bold">{match.deaths}</span>
                                                    <span className="text-gray-600">/</span>
                                                    <span className="text-white font-bold">{match.assists}</span>
                                                </div>
                                            </td>
                                            <td className="py-4 px-4 font-mono text-xs">
                                                <div className="flex flex-col gap-1">
                                                    <div className="flex justify-between w-24">
                                                        <span className="text-gray-600 uppercase text-[9px]">GPM</span>
                                                        <span className="text-yellow-500 font-bold">{match.gold_per_min}</span>
                                                    </div>
                                                    <div className="flex justify-between w-24">
                                                        <span className="text-gray-600 uppercase text-[9px]">XPM</span>
                                                        <span className="text-blue-400 font-bold">{match.xp_per_min}</span>
                                                    </div>
                                                </div>
                                            </td>
                                        </motion.tr>
                                    );
                                })
                            ) : (
                                <tr>
                                    <td colSpan="4" className="py-20 text-center">
                                        <p className="text-gray-600 font-dota uppercase tracking-widest text-xs italic">The Archives contain no recent scroll for this traveler.</p>
                                    </td>
                                </tr>
                            )}
                        </AnimatePresence>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default RecentMatches;
