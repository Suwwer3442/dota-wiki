
import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import { heroService, itemService, adminService, playerService } from '../services/api';

const DotaContext = createContext();

export const DotaProvider = ({ children }) => {
    const [heroes, setHeroes] = useState([]);
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [heroMap, setHeroMap] = useState({});
    const [itemMap, setItemMap] = useState({});

    useEffect(() => {
        const syncData = async () => {
            setLoading(true);
            try {
                let hList = [];
                let iList = [];

                try {
                    const heroesData = await heroService.getAll();
                    hList = Array.isArray(heroesData) ? heroesData : [];
                } catch (e) {
                    console.warn("Hero Archive Unreachable, using Local Memory Fallback.");
                    hList = [
                        { id: 1, remote_id: 1, name: "Anti-Mage" },
                        { id: 53, remote_id: 53, name: "Nature's Prophet" }
                    ];
                }

                try {
                    const itemsData = await itemService.getAll();
                    iList = Array.isArray(itemsData) ? itemsData : Object.values(itemsData);
                } catch (e) {
                    iList = [];
                }

                const hMap = hList.reduce((acc, hero) => {
                    const id = (hero.remote_id || hero.id || "").toString();
                    if (id) acc[id] = hero;
                    return acc;
                }, {});

                const iMap = iList.reduce((acc, item) => {
                    const id = (item.remote_id || item.id || "").toString();
                    if (id) acc[id] = item;
                    return acc;
                }, {});

                setHeroes(hList);
                setItems(iList);
                setHeroMap(hMap);
                setItemMap(iMap);
            } catch (err) {
                console.error("CONTEXT SYNC ERROR:", err);
                setError("Partial Archive Sync: Some scrolls may be missing.");
            } finally {
                setLoading(false);
            }
        };

        syncData();
    }, []);

    const getHeroById = useCallback((id) => {
        if (!id) return null;
        return heroMap[id.toString()] || null;
    }, [heroMap]);

    const getItemById = useCallback((id) => {
        if (!id) return null;
        return itemMap[id.toString()] || null;
    }, [itemMap]);

    const [rankingsCache, setRankingsCache] = useState({});

    const getHeroRankings = useCallback(async (id) => {
        if (!id) return null;
        if (rankingsCache[id]) return rankingsCache[id];
        try {
            const data = await heroService.getRankings(id);
            setRankingsCache(prev => ({ ...prev, [id]: data }));
            return data;
        } catch (err) {
            return null;
        }
    }, [rankingsCache]);

    const value = useMemo(() => ({
        heroes: heroes || [],
        items: items || [],
        heroMap,
        itemMap,
        loading,
        error,
        getHeroById,
        getItemById,
        getHeroRankings
    }), [
        heroes, items, heroMap, itemMap, loading, error, getHeroById, getItemById, getHeroRankings
    ]);

    return (
        <DotaContext.Provider value={value}>
            {children}
        </DotaContext.Provider>
    );
};

export const useDota = () => {
    const context = useContext(DotaContext);
    if (!context) {
        throw new Error("useDota must be used within a DotaProvider");
    }
    return context;
};
