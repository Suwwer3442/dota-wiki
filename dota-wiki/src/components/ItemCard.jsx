import React, { memo, useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Coins } from 'lucide-react';
import { getAssetUrl, getInternalItemName, getHeroImageUrl, PLACEHOLDER_IMG } from '../utils/AssetUtils';
import { itemService } from '../services/api';
import { useDota } from '../context/DotaContext';

const ItemCard = ({ item, priority, onImageError }) => {
    const { getHeroById } = useDota();
    const [topHeroes, setTopHeroes] = useState(null);
    const [loadingHeroes, setLoadingHeroes] = useState(false);

    // Пріоритет на dname (людська назва) замість name (технічна як item_blink)
    const itemName = item?.dname || item?.name || 'Unknown Item';
    const imgUrl = getAssetUrl(itemName, 'items');

    const handleMouseEnter = async () => {
        if (topHeroes || loadingHeroes) return;

        const internalName = getInternalItemName(itemName);
        if (!internalName) return;

        setLoadingHeroes(true);
        try {
            const heroes = await itemService.getHeroes(internalName);
            setTopHeroes(heroes);
        } catch (err) {
            console.error('Failed to fetch top heroes for item:', itemName);
        } finally {
            setLoadingHeroes(false);
        }
    };

    return (
        <Link to={`/item/${item.remote_id || item.id}`} className="block">
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -4, scale: 1.05 }}
                onMouseEnter={handleMouseEnter}
                className="bg-dota-card p-3 rounded-xl border border-white/5 hover:border-dota-purple/50 transition-all cursor-pointer flex flex-col items-center gap-3 group shadow-xl h-[180px]"
            >
                {/* Fixed Aspect Ratio for Items */}
                <div className="w-20 h-14 relative bg-gray-950 overflow-hidden rounded-md shadow-inner flex-shrink-0">
                    <img
                        src={imgUrl}
                        alt={itemName}
                        className="w-full h-full object-cover transition-transform group-hover:scale-110"
                        loading={priority ? "eager" : "lazy"}
                        fetchpriority={priority ? "high" : "auto"}
                        onError={(e) => {
                            e.target.onerror = null;
                            e.target.src = PLACEHOLDER_IMG;
                            // Викликаємо колбек якщо він переданий
                            if (onImageError) {
                                onImageError(itemName, imgUrl);
                            }
                        }}
                    />
                </div>
                <div className="text-center w-full px-1 flex-grow flex flex-col">
                    <h4 className="text-[10px] font-bold text-gray-200 truncate uppercase tracking-tighter group-hover:text-dota-purple transition-colors mb-1">
                        {itemName}
                    </h4>
                    {item.cost !== undefined && (
                        <div className="flex items-center justify-center gap-1 mb-2">
                            <Coins size={10} className="text-yellow-500" />
                            <span className="text-[9px] text-yellow-500 font-mono font-bold tracking-widest leading-none">
                                {item.cost}
                            </span>
                        </div>
                    )}

                    {/* Top Heroes Section */}
                    <div className="flex-grow flex items-end justify-center">
                        <div className="flex items-center gap-1 h-6">
                            {loadingHeroes && (
                                <div className="animate-spin rounded-full h-3 w-3 border-b-2 border-dota-purple/50 mx-auto"></div>
                            )}
                            {!loadingHeroes && topHeroes && topHeroes.map(h => {
                                const heroData = getHeroById(h.hero_id);
                                if (!heroData) return null;
                                return (
                                    <div
                                        key={h.hero_id}
                                        className="w-5 h-5 rounded-full overflow-hidden border border-white/20 shadow-sm"
                                        title={`${heroData.name || heroData.localized_name}: ${h.games} games`}
                                    >
                                        <img
                                            src={getHeroImageUrl(heroData.name || heroData.localized_name)}
                                            alt={heroData.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export default memo(ItemCard);

