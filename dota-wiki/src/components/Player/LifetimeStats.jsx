
import React from 'react';
import { motion } from 'framer-motion';
import {
    Crosshair, Skull, Swords, Target, Shield, Flame,
    Coins, Eye, Zap, Building, Heart, Mountain, Package, Bird
} from 'lucide-react';

const formatNumber = (num) => {
    if (!num || num === 0) return '0';
    if (num >= 1000000) return (num / 1000000).toFixed(1) + 'M';
    if (num >= 1000) return (num / 1000).toFixed(1) + 'K';
    return num.toLocaleString();
};

const StatItem = ({ icon: Icon, label, value, color, delay = 0 }) => (
    <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay, duration: 0.3 }}
        className="bg-gradient-to-br from-white/[0.03] to-transparent rounded-xl p-3 border border-white/5 hover:border-white/10 transition-all group"
    >
        <div className="flex items-center gap-3">
            <div className={`p-2 rounded-lg bg-gradient-to-br ${color} shadow-lg`}>
                <Icon size={14} className="text-white" />
            </div>
            <div className="flex-1 min-w-0">
                <p className="text-[8px] text-gray-500 uppercase font-black tracking-[0.2em] truncate">{label}</p>
                <p className="text-sm font-black text-white leading-none mt-0.5">{value}</p>
            </div>
        </div>
    </motion.div>
);

const LifetimeStats = ({ stats }) => {
    if (!stats) return null;

    const statItems = [
        { icon: Crosshair, label: 'Total Kills', value: formatNumber(stats.total_kills), color: 'from-red-500/30 to-red-600/10' },
        { icon: Skull, label: 'Total Deaths', value: formatNumber(stats.total_deaths), color: 'from-gray-500/30 to-gray-600/10' },
        { icon: Swords, label: 'Total Assists', value: formatNumber(stats.total_assists), color: 'from-blue-500/30 to-blue-600/10' },
        { icon: Target, label: 'Lifetime KDA', value: stats.kda, color: 'from-yellow-500/30 to-yellow-600/10' },
        { icon: Shield, label: 'Denies', value: formatNumber(stats.total_denies), color: 'from-green-500/30 to-green-600/10' },
        { icon: Coins, label: 'Last Hits', value: formatNumber(stats.total_last_hits), color: 'from-amber-500/30 to-amber-600/10' },
        { icon: Zap, label: 'Hero Damage', value: formatNumber(stats.total_hero_damage), color: 'from-purple-500/30 to-purple-600/10' },
        { icon: Building, label: 'Tower Damage', value: formatNumber(stats.total_tower_damage), color: 'from-orange-500/30 to-orange-600/10' },
        { icon: Heart, label: 'Hero Healing', value: formatNumber(stats.total_hero_healing), color: 'from-pink-500/30 to-pink-600/10' },
        { icon: Mountain, label: 'Roshan Kills', value: formatNumber(stats.total_roshan_kills), color: 'from-stone-500/30 to-stone-600/10' },
        { icon: Flame, label: 'Rampages', value: stats.rampages || 0, color: 'from-red-600/30 to-orange-600/10' },
        { icon: Eye, label: 'Wards Placed', value: formatNumber((stats.total_obs_placed || 0) + (stats.total_sen_placed || 0)), color: 'from-cyan-500/30 to-cyan-600/10' },
        { icon: Package, label: 'Camps Stacked', value: formatNumber(stats.total_camps_stacked), color: 'from-lime-500/30 to-lime-600/10' },
        { icon: Bird, label: 'Courier Kills', value: formatNumber(stats.total_courier_kills), color: 'from-sky-500/30 to-sky-600/10' },
    ];

    return (
        <div className="space-y-4">
            <div className="flex items-center gap-2">
                <div className="w-1.5 h-6 bg-gradient-to-b from-dota-red to-transparent rounded-full" />
                <h3 className="text-[10px] font-black text-gray-400 tracking-[0.3em] uppercase">
                    Lifetime Combat Records
                </h3>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-2">
                {statItems.map((stat, i) => (
                    <StatItem key={stat.label} {...stat} delay={i * 0.03} />
                ))}
            </div>
        </div>
    );
};

export default LifetimeStats;
