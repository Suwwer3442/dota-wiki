import React, { memo } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, Zap, Sword } from 'lucide-react';
import { getAssetUrl, PLACEHOLDER_IMG } from '../utils/AssetUtils';

const AttributeIcon = ({ attr }) => {
    switch (attr) {
        case 'str': return <div className="text-red-500 font-bold flex items-center gap-1"><Shield size={14} /> STR</div>;
        case 'agi': return <div className="text-green-500 font-bold flex items-center gap-1"><Zap size={14} /> AGI</div>;
        case 'int': return <div className="text-blue-500 font-bold flex items-center gap-1"><div className="w-3 h-3 bg-blue-500 rounded-full" /> INT</div>;
        default: return <div className="text-purple-500 font-bold flex items-center gap-1"><div className="w-3 h-3 bg-purple-500 rounded-full" /> ALL</div>;
    }
};

import { adminService } from '../services/api';

const HeroCard = ({ hero, priority }) => {
    const heroName = hero?.name || hero?.localized_name;
    const heroImg = getAssetUrl(heroName, 'heroes');

    const handleImageError = (e) => {
        e.target.onerror = null;
        e.target.src = PLACEHOLDER_IMG;

        // Silent report for specific critical heroes or all
        const criticalHeroes = ['Anti-Mage', "Nature's Prophet", 'Zeus'];
        if (criticalHeroes.includes(heroName) || heroName.toLowerCase().includes('zeus')) {
            adminService.reportError('hero_icon_fail', heroName, heroImg).catch(() => { });
        }
    };

    return (
        <Link to={`/hero/${hero.remote_id || hero.id}`} className="block">
            <motion.div
                layout
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                whileHover={{ y: -8, transition: { duration: 0.2 } }}
                className="group relative bg-dota-card rounded-xl overflow-hidden border border-white/5 transition-all cursor-pointer shadow-2xl hover:border-dota-red/40"
            >
                {/* Fixed Aspect Ratio Container to prevent layout shift */}
                <div className="relative aspect-[16/9] bg-gray-950 overflow-hidden">
                    <img
                        src={heroImg}
                        alt={heroName}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                        loading={priority ? "eager" : "lazy"}
                        fetchpriority={priority ? "high" : "auto"}
                        onError={handleImageError}
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 to-transparent p-4">
                        <h3 className="text-sm font-bold text-white font-dota uppercase tracking-tighter group-hover:text-dota-red transition-colors truncate">
                            {heroName}
                        </h3>
                    </div>
                </div>

                <div className="p-3 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-between">
                    <AttributeIcon attr={hero.attribute || hero.primary_attr} />
                    <div className="flex items-center gap-2 text-[10px] text-gray-500 font-bold uppercase">
                        {hero.attack_type}
                    </div>
                </div>
            </motion.div>
        </Link>
    );
};

export default memo(HeroCard);
