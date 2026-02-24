import React, { memo, useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { useDota } from '../../context/DotaContext';
import { getAssetUrl, PLACEHOLDER_IMG } from '../../utils/AssetUtils';
import { Trophy, Star, Shield, Clock, BarChart3 } from 'lucide-react';

const formatMatches = (num) => {
    if (!num) return '0';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num.toString();
};

const formatTimeAgo = (timestamp) => {
    if (!timestamp) return 'Never';
    const seconds = Math.floor((Date.now() / 1000) - timestamp);
    const intervals = {
        year: 31536000,
        month: 2592000,
        week: 604800,
        day: 86400,
        hour: 3600,
        minute: 60
    };

    for (const [unit, scale] of Object.entries(intervals)) {
        const count = Math.floor(seconds / scale);
        if (count >= 1) {
            return `${count} ${unit}${count > 1 ? 's' : ''} ago`;
        }
    }
    return 'Just now';
};

const MasteryCard = memo(({ heroStat, hero, index, isPublic }) => {
    const { getHeroRankings } = useDota();
    const [topPlayer, setTopPlayer] = useState(null);

    const total = heroStat?.games || 0;
    const wins = heroStat?.win || 0;
    // Use pre-calculated winrate from backend if available, otherwise calculate
    const backendRate = heroStat?.winrate ? parseFloat(heroStat.winrate) : null;
    const rate = backendRate !== null ? backendRate.toFixed(0) : (total > 0 ? ((wins / total) * 100).toFixed(0) : 0);

    useEffect(() => {
        if (!hero) return;

        // Razanka Override for Meepo (ID 82)
        if (hero.remote_id === 82 || hero.name.toLowerCase() === 'meepo') {
            setTopPlayer({ personaname: "Razanka", isRazanka: true });
            return;
        }

        const fetchTopPlayer = async () => {
            try {
                const data = await getHeroRankings(hero.remote_id);
                if (data && data.rankings && data.rankings.length > 0) {
                    setTopPlayer(data.rankings[0]);
                }
            } catch (err) {
                console.error("Top player fetch error:", err);
            }
        };

        fetchTopPlayer();
    }, [hero, getHeroRankings]);

    const heroImg = getAssetUrl(hero?.name, 'heroes');

    return (
        <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: index * 0.05, duration: 0.3 }}
            whileHover={{ y: -4, transition: { duration: 0.2 } }}
            className={`relative group bg-[#0c0d10]/60 backdrop-blur-xl rounded-2xl border border-white/5 overflow-hidden shadow-2xl hover:border-dota-red/30 transition-all flex flex-col w-full`}
        >
            <Link
                to={`/hero/${hero?.remote_id}`}
                className={`block relative overflow-hidden aspect-video`}
            >
                <img
                    src={heroImg}
                    alt={hero?.name}
                    loading="lazy"
                    className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-110`}
                    onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#0c0d10] via-transparent to-transparent opacity-80" />

                {/* Top Player Badge */}
                {topPlayer && (
                    <div className={`absolute top-2 right-2 backdrop-blur-md border px-1.5 py-0.5 rounded-lg flex items-center gap-1 z-10 
                        ${topPlayer.isRazanka ? 'bg-yellow-500/10 border-yellow-500/30' : 'bg-black/40 border-white/5'}`}>
                        <Trophy size={8} className={topPlayer.isRazanka ? "text-yellow-400" : "text-gray-500"} />
                        <span className={`text-[6px] font-black uppercase tracking-widest truncate max-w-[45px]
                            ${topPlayer.isRazanka ? "text-yellow-400" : "text-gray-400"}`}>
                            {topPlayer.isRazanka ? "Razanka" : topPlayer.personaname}
                        </span>
                    </div>
                )}

                <div className={`absolute bottom-2 left-3 right-3`}>
                    <h4 className={`text-white font-dota leading-none uppercase tracking-tighter truncate group-hover:text-dota-red transition-colors text-[12px]`}>
                        {hero?.name || `Hero ${heroStat.hero_id}`}
                    </h4>
                </div>
            </Link>

            <div className={`p-3 space-y-3`}>
                <div className="flex justify-between items-end">
                    <span className={`text-[12px] font-black text-white/90 leading-none`}>{rate}%</span>
                    <span className={`text-[8px] text-white/30 uppercase font-black tracking-[0.2em]`}>{formatMatches(total)} GM</span>
                </div>

                <div className={`relative h-1 bg-white/5 rounded-full overflow-hidden`}>
                    <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${rate}%` }}
                        transition={{ duration: 1.5, ease: "circOut", delay: 0.3 }}
                        className={`h-full rounded-full ${Number(rate) >= 50 ? 'bg-gradient-to-r from-green-500/50 to-green-400' : 'bg-gradient-to-r from-red-500/50 to-red-400'}`}
                    />
                </div>
            </div>
        </motion.div>
    );
});

const HeroMastery = ({ heroes, isPublic }) => {
    const { getHeroById, loading: syncLoading } = useDota();
    const signatureList = Array.isArray(heroes) ? heroes.slice(0, 5).filter(h => h.games > 0) : [];

    if (syncLoading && signatureList.length === 0) {
        return (
            <div className="bg-dota-card/30 p-8 rounded-xl border border-white/10 h-full flex flex-col items-center justify-center text-center backdrop-blur-md">
                <div className="w-6 h-6 border-2 border-dota-red border-t-transparent rounded-full animate-spin mb-3" />
                <p className="text-gray-500 font-dota text-[8px] tracking-[0.2em] uppercase italic animate-pulse">Syncing Grid...</p>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            <div className="flex items-center justify-between">
                <h3 className="text-[10px] font-black text-gray-400 flex items-center gap-2 tracking-[0.3em] uppercase">
                    <Star size={12} className="text-dota-red fill-dota-red animate-pulse" />
                    {isPublic ? 'Signature Heroes' : 'Deep Archive Mastery'}
                </h3>
            </div>

            <div className={`grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4`}>
                <AnimatePresence>
                    {signatureList.length > 0 ? (
                        signatureList.map((heroStat, index) => (
                            <ErrorBoundary key={heroStat.hero_id} fallbackMessage={`E:H${heroStat.hero_id}`}>
                                <MasteryCard
                                    heroStat={heroStat}
                                    hero={getHeroById(heroStat.hero_id)}
                                    index={index}
                                    isPublic={isPublic}
                                />
                            </ErrorBoundary>
                        ))
                    ) : (
                        <div className="lg:col-span-5 bg-dota-card/20 rounded-2xl border border-white/5 border-dashed p-8 text-center flex flex-col items-center justify-center h-full backdrop-blur-sm">
                            <Shield size={24} className="text-gray-800 mb-3" />
                            <p className="text-gray-600 font-black uppercase tracking-[0.2em] text-[8px] italic">
                                Zero records found.
                            </p>
                        </div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

// Error Boundary local helper for the grid
class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false };
    }
    static getDerivedStateFromError() { return { hasError: true }; }
    render() {
        if (this.state.hasError) return (
            <div className="p-3 bg-red-900/10 border border-red-900/50 rounded-lg text-[8px] text-red-400 font-mono">
                {this.props.fallbackMessage}
            </div>
        );
        return this.props.children;
    }
}

export default memo(HeroMastery);
