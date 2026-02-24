import React, { useState, useMemo, memo } from 'react';
import { useDota } from '../context/DotaContext';
import HeroGrid from '../components/HeroGrid';
import ItemCard from '../components/ItemCard';
import { Search, Loader2, ShoppingCart, Sword, BookOpen } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { UA } from '../constants/locales';

const ItemGrid = memo(({ items, onImageError }) => {
    return (
        <div
            className="grid grid-cols-2 sm:grid-cols-4 md:grid-cols-6 lg:grid-cols-8 xl:grid-cols-10 gap-4"
            style={{ contentVisibility: 'auto', contain: 'paint' }}
        >
            <AnimatePresence>
                {(items || []).map((item, index) => (
                    <ItemCard
                        key={item.remote_id || item.id}
                        item={item}
                        priority={index < 20}
                        onImageError={onImageError}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
});

import { useLocation } from 'react-router-dom';

const Library = () => {
    const { heroes, items, loading, error } = useDota();
    const location = useLocation();
    const [activeTab, setActiveTab] = useState(location.state?.tab || 'heroes'); // 'heroes' or 'items'
    const [searchTerm, setSearchTerm] = useState('');
    const [filterAttr, setFilterAttr] = useState('all');
    const [brokenItems, setBrokenItems] = useState(new Set());

    // Функція для відстеження проблемних предметів
    const handleImageError = (itemName, url) => {
        setBrokenItems(prev => new Set([...prev, itemName]));
        console.warn('❌ Іконка не завантажилась:', itemName, url);
    };

    // Filtered data calculations
    const filteredHeroes = useMemo(() =>
        heroes.filter(hero =>
            (hero.name || hero.localized_name || '').toLowerCase().includes(searchTerm.toLowerCase()) &&
            (filterAttr === 'all' || hero.attribute === filterAttr || hero.primary_attr === filterAttr)
        ), [heroes, searchTerm, filterAttr]);

    const filteredItems = useMemo(() =>
        items.filter(item => {
            const name = item.name || item.dname;
            return name && name !== 'Unknown Item' && name !== 'tough' && name.toLowerCase().includes(searchTerm.toLowerCase());
        }), [items, searchTerm]);

    return (
        <div className="container mx-auto px-6 py-8">
            {error && (
                <div className="mb-8 bg-red-500/10 border border-red-500/20 p-4 rounded-xl flex items-center justify-between text-red-500 text-[10px] font-bold uppercase tracking-[0.2em] shadow-lg animate-pulse">
                    <div className="flex items-center gap-3">
                        <AlertCircle size={16} />
                        <span>Partial Archive Access: Some scrolls are missing from the Fountain.</span>
                    </div>
                    <button onClick={() => window.location.reload()} className="hover:underline">Refresh archives</button>
                </div>
            )}
            {/* Page Header & Tabs */}
            <div className="flex flex-col lg:flex-row items-center justify-between mb-8 sm:mb-12 gap-6 lg:gap-8">
                <div className="w-full lg:w-auto">
                    <h1 className="text-3xl sm:text-5xl font-dota text-white uppercase tracking-tighter mb-6 flex items-center justify-center lg:justify-start gap-4">
                        <BookOpen className="text-dota-red" size={32} />
                        {UA.nav.library}
                    </h1>

                    {/* Segmented Control Switcher */}
                    <div className="flex bg-black/40 rounded-xl p-1 border border-white/5 shadow-2xl w-full sm:w-fit backdrop-blur-md mx-auto lg:mx-0">
                        <button
                            onClick={() => setActiveTab('heroes')}
                            className={`flex-1 sm:flex-none flex items-center justify-center gap-3 px-6 sm:px-10 py-3 rounded-lg text-[10px] sm:text-xs font-bold transition-all uppercase tracking-widest ${activeTab === 'heroes' ? 'bg-dota-red text-white shadow-[0_0_20px_rgba(239,68,68,0.3)]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                        >
                            <Sword size={14} className={activeTab === 'heroes' ? 'text-white' : 'text-gray-600'} />
                            {UA.heroes.title}
                        </button>
                        <button
                            onClick={() => setActiveTab('items')}
                            className={`flex-1 sm:flex-none flex items-center justify-center gap-3 px-6 sm:px-10 py-3 rounded-lg text-[10px] sm:text-xs font-bold transition-all uppercase tracking-widest ${activeTab === 'items' ? 'bg-dota-purple text-white shadow-[0_0_20px_rgba(168,85,247,0.3)]' : 'text-gray-500 hover:text-gray-300 hover:bg-white/5'}`}
                        >
                            <ShoppingCart size={14} className={activeTab === 'items' ? 'text-white' : 'text-gray-600'} />
                            {UA.items.title}
                        </button>
                    </div>
                </div>

                <div className="flex flex-col sm:flex-row gap-4 w-full lg:w-auto">
                    {/* Search Component */}
                    <div className="relative group w-full sm:w-64 lg:w-72">
                        <Search className={`absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 transition-colors ${activeTab === 'heroes' ? 'group-focus-within:text-dota-red' : 'group-focus-within:text-dota-purple'}`} size={18} />
                        <input
                            type="text"
                            placeholder={activeTab === 'heroes' ? UA.heroes.searchPlaceholder : UA.items.searchPlaceholder}
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className="bg-dota-card border border-white/5 rounded-full py-3 sm:py-3.5 pl-12 pr-6 text-white focus:outline-none w-full shadow-xl transition-all text-sm"
                            style={{ borderColor: activeTab === 'heroes' ? 'rgba(239, 68, 68, 0.1)' : 'rgba(168, 85, 247, 0.1)' }}
                        />
                    </div>

                    {/* Attribute Filters (Only for Heroes) */}
                    {activeTab === 'heroes' && (
                        <div className="flex bg-dota-card rounded-full p-1 border border-white/5 shadow-inner overflow-x-auto no-scrollbar">
                            {['all', 'str', 'agi', 'int'].map(attr => (
                                <button
                                    key={attr}
                                    onClick={() => setFilterAttr(attr)}
                                    className={`flex-1 sm:flex-none px-4 sm:px-5 py-2 rounded-full text-[9px] sm:text-[10px] font-bold transition-all uppercase tracking-widest whitespace-nowrap ${filterAttr === attr ? 'bg-white/10 text-white shadow-lg' : 'text-gray-500 hover:text-gray-300'}`}
                                >
                                    {UA.heroes.filters[attr]}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
            </div>

            {loading ? (
                <div className="flex flex-col justify-center items-center h-96 gap-6">
                    <Loader2 className={`animate-spin ${activeTab === 'heroes' ? 'text-dota-red' : 'text-dota-purple'}`} size={48} />
                    <p className="text-gray-600 font-dota uppercase tracking-widest text-xs animate-pulse">
                        {activeTab === 'heroes' ? "Consulting the Oracle..." : "Questioning the Shopkeeper..."}
                    </p>
                </div>
            ) : (
                <div className="min-h-[60vh]">
                    {/* Instant Toggle Logic: Both containers exist in DOM, CSS toggles visibility */}
                    <div className={activeTab === 'heroes' ? 'block' : 'hidden'}>
                        <HeroGrid heroes={filteredHeroes} />
                        {filteredHeroes.length === 0 && (
                            <div className="py-24 text-center">
                                <p className="text-gray-500 font-dota uppercase tracking-widest italic text-sm">No legends match your search criteria.</p>
                            </div>
                        )}
                    </div>

                    <div className={activeTab === 'items' ? 'block' : 'hidden'}>
                        <ItemGrid items={filteredItems} onImageError={handleImageError} />
                        {filteredItems.length === 0 && (
                            <div className="py-24 text-center">
                                <p className="text-gray-500 font-dota uppercase tracking-widest italic text-sm">The Shopkeeper has no such artifact in stock.</p>
                            </div>
                        )}

                        {/* Секція з проблемними предметами */}
                        {brokenItems.size > 0 && (
                            <div className="mt-12 bg-red-900/10 border border-red-500/30 rounded-xl p-6">
                                <h3 className="text-red-500 font-bold text-lg mb-4 flex items-center gap-2">
                                    ⚠️ Предмети без іконок ({brokenItems.size})
                                </h3>
                                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
                                    {Array.from(brokenItems).map((itemName, idx) => (
                                        <div key={idx} className="bg-black/40 p-3 rounded-lg border border-red-500/20">
                                            <p className="text-red-400 text-sm font-mono break-words">{itemName}</p>
                                        </div>
                                    ))}
                                </div>
                                <button
                                    onClick={() => {
                                        const list = Array.from(brokenItems).join('\n');
                                        navigator.clipboard.writeText(list);
                                        alert('Список скопійовано!');
                                    }}
                                    className="mt-4 bg-red-500 hover:bg-red-600 text-white px-6 py-2 rounded-lg text-sm font-bold transition-all"
                                >
                                    📋 Копіювати список
                                </button>
                            </div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
};

export default memo(Library);
