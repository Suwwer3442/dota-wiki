import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDota } from '../context/DotaContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Sword, Book, BarChart3, ChevronLeft, AlertTriangle } from 'lucide-react';
import { getAssetUrl, PLACEHOLDER_IMG } from '../utils/AssetUtils';

const formatValue = (num) => {
    if (!num) return '0';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'k';
    return num.toString();
};

const HeroDetail = () => {

    const { heroId } = useParams();
    const { getHeroById, getHeroRankings, loading: syncLoading } = useDota();
    const [dynamicData, setDynamicData] = useState(null);
    const [statsLoading, setStatsLoading] = useState(true);
    const [rankings, setRankings] = useState(null);

    const hero = getHeroById(heroId);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!hero) return;

        // Fetch dynamic stats and rankings
        const fetchData = async () => {
            setStatsLoading(true);

            // Simulation of winrate/complexity while rankings fetch
            setDynamicData({
                winrate: (50 + Math.random() * 5).toFixed(1),
                complexity: hero.complexity || 2,
                roles: hero.roles || ['Carry', 'Escape']
            });

            // Handle Meepo Easter Egg
            if (hero.name.toLowerCase() === 'meepo' || hero.remote_id === 82) {
                setRankings({
                    isRazanka: true,
                    personaname: "Razanka",
                    score: 99999,
                    avatar: getAssetUrl('meepo', 'heroes'),
                    status: "World's Best Meepo",
                    account_id: 86745912 // Example ID for Razanka
                });
                setStatsLoading(false);
                return;
            }

            try {
                const data = await getHeroRankings(hero.remote_id);
                if (data && data.rankings && data.rankings.length > 0) {
                    setRankings(data.rankings[0]);
                } else {
                    setRankings("none");
                }
            } catch (err) {
                console.error("Rankings fetch error:", err);
                setRankings("none");
            }
            setStatsLoading(false);
        };

        fetchData();
    }, [heroId, hero, getHeroRankings]);

    // Absolute Guards
    if (syncLoading && !hero) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh]">
                <div className="w-16 h-16 border-4 border-dota-red border-t-transparent rounded-full animate-spin mb-6" />
                <p className="text-gray-400 animate-pulse font-dota uppercase tracking-widest text-sm">Consulting the Oracle...</p>
            </div>
        );
    }

    if (!hero) {
        return (
            <div className="container mx-auto px-6 py-32 text-center">
                <div className="bg-dota-card p-12 rounded-2xl border border-white/5 max-w-2xl mx-auto shadow-2xl">
                    <AlertTriangle className="text-yellow-500 mx-auto mb-6" size={48} />
                    <h1 className="text-3xl font-dota text-white mb-4 uppercase">Hero Not Found</h1>
                    <p className="text-gray-400 mb-8 max-w-md mx-auto leading-relaxed">
                        ID {heroId} is missing from the Archives.
                    </p>
                    <Link to="/heroes" className="bg-dota-red hover:bg-dota-crimson text-white px-10 py-4 rounded-full font-bold transition-all uppercase tracking-widest text-xs inline-block shadow-lg">
                        Return to Library
                    </Link>
                </div>
            </div>
        );
    }

    // Safe Data Transformation
    const attr = hero.attribute || 'all';
    const cdnUrl = getAssetUrl(hero.name || 'Unknown', 'heroes');


    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto px-6 py-12"
        >
            <Link to="/heroes" className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors group">
                <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-dota text-sm uppercase tracking-widest">Back to Archives</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Instant Hydration Area */}
                <div className="lg:col-span-5 space-y-6">
                    <div className="relative rounded-2xl overflow-hidden border-2 border-white/5 shadow-2xl bg-black">
                        <img
                            src={cdnUrl}
                            alt={hero.name}
                            loading="lazy"
                            className="w-full h-auto"
                            onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                        />
                        <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black p-8">
                            <h1 className="text-5xl font-dota text-white uppercase tracking-tighter">{hero.name}</h1>
                        </div>
                    </div>

                    <div className="bg-dota-card p-6 rounded-2xl border border-white/5 flex items-center justify-between">
                        <div className="flex items-center gap-4">
                            <div className="w-16 h-16 rounded-full bg-white/5 flex items-center justify-center border border-white/10">
                                <span className="text-2xl font-bold uppercase text-white">{attr}</span>
                            </div>
                            <div>
                                <p className="text-gray-500 text-[10px] uppercase font-bold tracking-widest">Primary Attribute</p>
                                <p className="text-xl font-dota uppercase text-white">
                                    {attr === 'str' ? 'Strength' : attr === 'agi' ? 'Agility' : attr === 'int' ? 'Intelligence' : 'Universal'}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Content Area */}
                <div className="lg:col-span-7 space-y-8">
                    <div className="bg-dota-card p-8 rounded-2xl border border-white/5 relative overflow-hidden h-64 overflow-y-auto scrollbar-thin scrollbar-thumb-dota-red/20">
                        <div className="absolute top-0 left-0 w-1 h-full bg-dota-red" />
                        <h2 className="text-2xl font-dota text-white mb-6 uppercase tracking-widest">Ancient Lore</h2>
                        <p className="text-gray-300 leading-relaxed font-serif text-lg italic">
                            {hero.description || "The history of this legend is etched into the very soil of the battlefield. Reborn through the power of the Ancients, they serve as a testament to the eternal struggle for dominance."}
                        </p>
                    </div>

                    {/* Dynamic Stats Area with Local Loading */}
                    <AnimatePresence mode="wait">
                        {statsLoading ? (
                            <motion.div
                                key="loader"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="bg-dota-card p-12 rounded-2xl border border-white/5 flex flex-col items-center justify-center min-h-[200px]"
                            >
                                <div className="w-8 h-8 border-2 border-dota-red border-t-transparent rounded-full animate-spin mb-4" />
                                <span className="text-xs text-gray-600 font-bold uppercase tracking-widest">Calculating Combat Potential...</span>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="stats"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="grid grid-cols-1 md:grid-cols-2 gap-6"
                            >
                                <div className="bg-dota-card p-8 rounded-2xl border border-white/5 text-center flex flex-col justify-center">
                                    <BarChart3 className="text-green-500 mx-auto mb-4" size={32} />
                                    <h3 className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-2">Global Winrate</h3>
                                    <div className="text-5xl font-mono font-bold text-white">{dynamicData?.winrate}%</div>
                                </div>

                                <div className="bg-dota-card p-8 rounded-2xl border border-white/5 relative group overflow-hidden">
                                    <div className="absolute inset-0 bg-yellow-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                                    <div className="absolute top-0 right-0 p-2">
                                        <div className={`w-2 h-2 rounded-full ${rankings?.isRazanka ? 'bg-yellow-500 animate-ping' : 'bg-green-500'}`} />
                                    </div>

                                    <h3 className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-6 flex items-center gap-2">
                                        <Shield size={14} className="text-yellow-500" />
                                        Hall of Fame
                                    </h3>

                                    {rankings === "none" ? (
                                        <div className="text-center py-4">
                                            <p className="text-gray-500 italic text-sm">Archival data pending...</p>
                                        </div>
                                    ) : (
                                        <div className="flex items-center gap-4">
                                            <div className={`relative ${rankings?.isRazanka ? 'p-1 bg-gradient-to-tr from-yellow-600 to-yellow-300 rounded-full shadow-[0_0_15px_rgba(234,179,8,0.4)]' : ''}`}>
                                                <img
                                                    src={rankings?.avatar}
                                                    alt={rankings?.personaname}
                                                    className="w-16 h-16 rounded-full border-2 border-white/10"
                                                    onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                                                />
                                            </div>
                                            <div className="flex-1 min-w-0">
                                                <Link
                                                    to={`/player/${rankings?.account_id}`}
                                                    className={`text-xl font-bold truncate block hover:underline ${rankings?.isRazanka ? 'text-yellow-400' : 'text-white'}`}
                                                >
                                                    {rankings?.personaname}
                                                </Link>
                                                <p className="text-[10px] text-gray-500 uppercase tracking-widest">
                                                    {rankings?.isRazanka ? rankings.status : `Score: ${formatValue(rankings?.score)}`}
                                                </p>
                                            </div>
                                        </div>
                                    )}

                                    {rankings?.isRazanka && (
                                        <div className="mt-4 pt-4 border-t border-white/5">
                                            <p className="text-[10px] text-yellow-500/80 italic text-center uppercase tracking-tighter">
                                                Legacy Status: Unbeatable
                                            </p>
                                        </div>
                                    )}
                                </div>

                                <div className="md:col-span-2 bg-dota-card p-8 rounded-2xl border border-white/5">
                                    <h3 className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-6">Roles</h3>
                                    <div className="flex flex-wrap gap-2">
                                        {dynamicData?.roles.map(role => (
                                            <span key={role} className="px-3 py-1 bg-white/5 rounded-full text-[10px] text-gray-300 uppercase tracking-widest border border-white/10 italic">
                                                {role}
                                            </span>
                                        ))}
                                    </div>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};

export default HeroDetail;
