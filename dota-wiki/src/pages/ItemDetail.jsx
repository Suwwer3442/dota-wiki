import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { useDota } from '../context/DotaContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Coins, Book, Users, Layers, ChevronLeft, ShoppingBag, AlertCircle } from 'lucide-react';
import { getAssetUrl, getInternalItemName, PLACEHOLDER_IMG } from '../utils/AssetUtils';
import { itemService } from '../services/api';

const ItemDetail = () => {

    const { itemId } = useParams();
    const { getItemById, getHeroById, loading: syncLoading } = useDota();
    const [carriers, setCarriers] = useState([]);
    const [statsLoading, setStatsLoading] = useState(true);

    const item = getItemById(itemId);

    useEffect(() => {
        window.scrollTo(0, 0);
        if (!item) return;

        const internalName = getInternalItemName(item.name || item.dname);

        setStatsLoading(true);
        // Load Top Heroes for this item
        if (internalName) {
            itemService.getHeroes(internalName).then(data => {
                const cHeroes = data.map(h => getHeroById(h.hero_id)).filter(Boolean);
                setCarriers(cHeroes);
                setStatsLoading(false);
            }).catch(err => {
                console.error("Failed to load item carriers", err);
                setStatsLoading(false);
            });
        } else {
            setStatsLoading(false);
        }


    }, [itemId, item, getHeroById]);

    if (syncLoading && !item) {
        return (
            <div className="flex flex-col items-center justify-center min-h-[70vh]">
                <div className="w-16 h-16 border-4 border-dota-purple border-t-transparent rounded-full animate-spin mb-6" />
                <p className="text-gray-400 animate-pulse font-dota uppercase tracking-widest text-sm">Consulting the Shopkeeper...</p>
            </div>
        );
    }

    if (!item) {
        return (
            <div className="container mx-auto px-6 py-32 text-center">
                <div className="bg-dota-card p-12 rounded-2xl border border-white/5 max-w-2xl mx-auto shadow-2xl">
                    <AlertCircle className="text-dota-purple mx-auto mb-6" size={48} />
                    <h1 className="text-3xl font-dota text-white mb-4 uppercase">Artifact Missing</h1>
                    <p className="text-gray-400 mb-8">Item ID {itemId} is not in stock.</p>
                    <Link to="/items" state={{ tab: 'items' }} className="bg-dota-purple hover:bg-purple-600 text-white px-10 py-4 rounded-full font-bold transition-all uppercase tracking-widest text-xs inline-block">
                        Back to Shop
                    </Link>
                </div>
            </div>
        );
    }

    const itemImgUrl = getAssetUrl(item?.name || 'Unknown Item', 'items');


    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="container mx-auto px-6 py-12"
        >
            <Link to="/items" state={{ tab: 'items' }} className="flex items-center gap-2 text-gray-400 hover:text-white mb-8 transition-colors group">
                <ChevronLeft className="group-hover:-translate-x-1 transition-transform" />
                <span className="font-dota text-sm uppercase tracking-widest">Back to Secret Shop</span>
            </Link>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                {/* Visual Section (Instant) */}
                <div className="lg:col-span-4 space-y-6">
                    <div className="bg-dota-card aspect-video relative rounded-2xl overflow-hidden border-2 border-dota-purple/30 shadow-2xl">
                        <img
                            src={itemImgUrl}
                            alt={item.name}
                            loading="lazy"
                            className="w-full h-full object-cover"
                            onError={(e) => { e.target.src = 'https://www.dotabuff.com/assets/logo-dota-2-2023-eb3e99709d73d7499d630b05b38ed3fd487e41695275811d04499d82121e784f.png'; }}
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent" />
                        <div className="absolute bottom-4 right-4 bg-black/90 px-4 py-2 rounded-lg border border-yellow-500/50 flex items-center gap-2">
                            <Coins className="text-yellow-500" size={18} />
                            <span className="text-2xl font-mono font-bold text-yellow-500">{item.cost || 0}</span>
                        </div>
                    </div>
                    <div className="bg-dota-card p-6 rounded-2xl border border-white/5">
                        <h1 className="text-3xl font-dota text-white uppercase mb-2">{item.name}</h1>
                        <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Standard Utility Artifact</span>
                    </div>
                </div>

                {/* Content Section (Instant Lore, Dynamic Carriers) */}
                <div className="lg:col-span-8 space-y-8">
                    <div className="bg-dota-card p-8 rounded-2xl border border-white/5 relative overflow-hidden h-48 overflow-y-auto scrollbar-thin scrollbar-thumb-dota-purple/20">
                        <div className="absolute top-0 left-0 w-1 h-full bg-dota-purple" />
                        <h2 className="text-2xl font-dota text-white mb-4 uppercase tracking-widest">Item Lore</h2>
                        <p className="text-gray-300 leading-relaxed font-serif text-lg italic">
                            {item.description || `The ${item.name} is a relic whispered of in the dark corners of the world. It hums with a power that can turn the tide of even the most desperate battles.`}
                        </p>
                    </div>

                    <AnimatePresence mode="wait">
                        {statsLoading ? (
                            <motion.div
                                key="loader"
                                initial={{ opacity: 0 }}
                                animate={{ opacity: 1 }}
                                exit={{ opacity: 0 }}
                                className="bg-dota-card p-12 rounded-2xl border border-white/5 flex flex-col items-center justify-center min-h-[160px]"
                            >
                                <div className="w-8 h-8 border-2 border-dota-purple border-t-transparent rounded-full animate-spin mb-4" />
                                <span className="text-xs text-gray-600 font-bold uppercase tracking-widest">Hydrating Merchant Logs...</span>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="carriers"
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-dota-card p-8 rounded-2xl border border-white/5"
                            >
                                <h3 className="text-gray-500 text-[10px] uppercase font-bold tracking-widest mb-6 flex items-center gap-2 font-dota">
                                    <Users size={14} className="text-dota-purple" /> Common Carriers
                                </h3>
                                <div className="flex gap-4">
                                    {carriers.map((hero, idx) => (
                                        <Link to={`/hero/${hero.remote_id}`} key={idx} className="block group">
                                            <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-white/5 group-hover:border-dota-purple transition-all shadow-xl bg-black">
                                                <img
                                                    src={getAssetUrl(hero.name, 'heroes')}
                                                    alt={hero.name}
                                                    className="w-full h-full object-cover transition-transform group-hover:scale-125"
                                                    onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                                                />
                                            </div>
                                        </Link>
                                    ))}

                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </div>
            </div>
        </motion.div>
    );
};


export default ItemDetail;
