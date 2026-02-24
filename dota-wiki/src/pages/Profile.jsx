
import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { playerService } from '../services/api';
import PlayerHeader from '../components/Player/PlayerHeader';
import HeroMastery from '../components/Player/HeroMastery';
import RecentMatches from '../components/Player/RecentMatches';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Ghost, Trash2, Search, Link as LinkIcon, AlertCircle } from 'lucide-react';
import LifetimeStats from '../components/Player/LifetimeStats';
import { useAuth } from '../context/AuthContext';
import { to64, isValidID } from '../utils/IdUtils';
import { CombatRadar, PerformanceTrend } from '../components/Player/ProfileCharts';

const MissingIdentity = ({ onSearch }) => {
    const [id, setId] = useState('');
    return (
        <div className="container mx-auto px-6 py-10 sm:py-20">
            <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                className="max-w-2xl mx-auto bg-dota-card/80 border border-white/5 p-8 sm:p-12 rounded-[2rem] sm:rounded-[3rem] backdrop-blur-3xl text-center shadow-2xl relative overflow-hidden"
            >
                <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-transparent via-dota-red to-transparent opacity-30" />
                <div className="w-16 h-16 sm:w-20 sm:h-20 bg-dota-red/10 rounded-2xl sm:rounded-3xl flex items-center justify-center mx-auto mb-6 sm:mb-8 border border-dota-red/20">
                    <LinkIcon className="text-dota-red" size={28} />
                </div>
                <h2 className="text-3xl sm:text-4xl font-dota text-white uppercase italic mb-4">Unlinked Archive</h2>
                <p className="text-gray-500 text-[10px] sm:text-xs font-black uppercase tracking-[0.2em] sm:tracking-[0.3em] mb-8 sm:mb-12">No identity coordinates found in this scroll. Connect a SteamID to decrypt combat data.</p>

                <form onSubmit={(e) => { e.preventDefault(); onSearch(id); }} className="relative group">
                    <input
                        type="text"
                        placeholder="Enter SteamID (32 or 64 bit)..."
                        value={id}
                        onChange={(e) => setId(e.target.value)}
                        className="w-full bg-black/60 border border-white/10 rounded-xl sm:rounded-2xl px-6 sm:px-8 py-4 sm:py-5 text-white placeholder-gray-800 outline-none focus:border-dota-red/40 transition-all text-sm mb-4 sm:mb-6 font-mono"
                    />
                    <button
                        type="submit"
                        className="w-full bg-dota-red hover:bg-dota-crimson text-white font-black py-4 sm:py-5 rounded-xl sm:rounded-2xl transition-all shadow-xl uppercase tracking-[0.3em] sm:tracking-[0.4em] text-[10px] sm:text-[11px] flex items-center justify-center gap-3"
                    >
                        <Search size={16} /> Decrypt Identity
                    </button>
                </form>
            </motion.div>
        </div>
    );
};

const ProfileSkeleton = () => (
    <div className="min-h-screen bg-dota-dark container mx-auto px-6 py-12 space-y-12">
        <div className="h-64 bg-white/5 rounded-[40px] animate-pulse" />
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="h-96 bg-white/5 rounded-[40px] animate-pulse" />
            <div className="h-96 bg-white/5 rounded-[40px] animate-pulse" />
        </div>
        <div className="h-[600px] bg-white/5 rounded-[40px] animate-pulse" />
    </div>
);

const Profile = () => {
    const { steamId: rawId } = useParams();
    const navigate = useNavigate();
    const { user, deleteAccount } = useAuth();

    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [showConfirmDelete, setShowConfirmDelete] = useState(false);
    const [isDeleting, setIsDeleting] = useState(false);

    const isNone = rawId === 'none' || !rawId;
    const steamId = isNone ? null : to64(rawId);
    const isOwner = user?.steamId === steamId;

    const fetchData = async (targetId) => {
        if (!targetId || !isValidID(targetId)) return;
        const id64 = to64(targetId);
        setLoading(true);
        setError(null);
        try {
            const result = await playerService.getStats(id64);
            if (!result || (!result.player_summary && !result.profile)) {
                throw new Error("Subject coordinates disappeared from public archives.");
            }
            setData(result);
            if (isNone) navigate(`/player/${id64}`);
        } catch (err) {
            setError(err.response?.data?.message || err.message || "Archive Access Terminated");
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        if (steamId) fetchData(steamId);
    }, [steamId]);

    const handleDelete = async () => {
        setIsDeleting(true);
        try {
            await deleteAccount();
        } catch (e) {
            alert(e.message);
            setIsDeleting(false);
            setShowConfirmDelete(false);
        }
    };

    if (loading && !data) return <ProfileSkeleton />;

    if (isNone && !data) {
        return <MissingIdentity onSearch={fetchData} />;
    }

    if (error) {
        return (
            <div className="container mx-auto px-6 py-40 text-center">
                <motion.div initial={{ scale: 0.9, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="bg-dota-card p-16 rounded-[40px] border border-white/5 max-w-xl mx-auto shadow-[0_40px_100px_rgba(0,0,0,0.5)]">
                    <Ghost size={64} className="mx-auto text-gray-800 mb-8" />
                    <h2 className="text-4xl font-dota text-white mb-4 uppercase italic">Archive error</h2>
                    <p className="text-red-500/70 text-[10px] font-black uppercase tracking-[0.3em] mb-12">{error}</p>
                    <button onClick={() => navigate('/')} className="bg-white/5 hover:bg-white/10 text-white px-12 py-5 rounded-2xl font-black uppercase tracking-widest text-[10px] transition-all border border-white/5">
                        Return to Scanner
                    </button>
                </motion.div>
            </div>
        );
    }

    const profile = data?.player_summary || data?.profile;
    const matches = data?.extended_stats?.recent_matches || [];
    const winLoss = { win: profile?.win || 0, lose: profile?.lose || 0 };

    return (
        <div className="min-h-screen bg-dota-dark relative pb-20">
            {/* Ambient Atmosphere */}
            <div className="fixed inset-0 pointer-events-none z-0">
                <div className="absolute inset-0 bg-gradient-to-br from-black via-dota-dark to-black opacity-100" />
                <div className="absolute inset-0 bg-[url('https://cdn.cloudflare.steamstatic.com/apps/dota2/images/dota_react/home/heroes_full.jpg')] bg-cover bg-bottom opacity-[0.03] grayscale contrast-150" />
            </div>

            <div className="container mx-auto px-6 py-6 relative z-10">
                <div className="max-w-[1440px] mx-auto space-y-10">

                    {/* Minimal Sync Alert */}
                    <AnimatePresence>
                        {data?.status === 'indexing' && (
                            <motion.div
                                initial={{ y: -50, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                exit={{ y: -50, opacity: 0 }}
                                className="bg-dota-red/10 border border-dota-red/20 p-2 rounded-full flex items-center justify-center gap-3 w-max mx-auto px-6 backdrop-blur-xl"
                            >
                                <div className="w-2 h-2 bg-dota-red rounded-full animate-pulse" />
                                <span className="text-[8px] font-black text-dota-red uppercase tracking-[0.4em]">Synchronizing Real-time combat scrolls</span>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {/* Owner Control Panel */}
                    <AnimatePresence mode="wait">
                        {isOwner && (
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="bg-gradient-to-r from-dota-red/20 to-blue-600/20 border border-white/10 p-6 rounded-3xl flex items-center justify-between backdrop-blur-3xl shadow-2xl overflow-hidden relative"
                            >
                                <div className="flex items-center gap-5">
                                    <div className="p-3 bg-dota-red/10 rounded-2xl border border-dota-red/20">
                                        <ShieldCheck className="text-dota-red animate-pulse" size={28} />
                                    </div>
                                    <div>
                                        <h3 className="text-white font-dota text-lg uppercase tracking-widest italic leading-none">Personal Archive Access</h3>
                                        <p className="text-[9px] text-gray-400 uppercase tracking-widest font-black mt-1">Deep combat analytics are fully decrypted.</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    {!showConfirmDelete ? (
                                        <button
                                            onClick={() => setShowConfirmDelete(true)}
                                            className="bg-red-500/10 hover:bg-red-500/20 text-red-500 border border-red-500/20 px-6 py-3 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all flex items-center gap-2"
                                        >
                                            <Trash2 size={14} /> Erase Identity
                                        </button>
                                    ) : (
                                        <motion.div initial={{ x: 20 }} animate={{ x: 0 }} className="flex items-center gap-2 bg-black/60 p-1.5 rounded-xl border border-white/10">
                                            <span className="text-[8px] text-gray-400 uppercase font-black px-3">Are you sure?</span>
                                            <button
                                                onClick={handleDelete}
                                                disabled={isDeleting}
                                                className="bg-red-600 hover:bg-red-500 text-white px-4 py-2 rounded-lg text-[8px] font-black uppercase tracking-widest transition-all shadow-lg"
                                            >
                                                {isDeleting ? 'Erasing...' : 'Confirm'}
                                            </button>
                                            <button
                                                onClick={() => setShowConfirmDelete(false)}
                                                className="text-gray-500 hover:text-white px-3 py-2 text-[8px] font-black uppercase tracking-widest transition-all"
                                            >
                                                Cancel
                                            </button>
                                        </motion.div>
                                    )}
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>

                    {data && (
                        <div className="space-y-12">
                            <PlayerHeader profile={profile} winLoss={winLoss} />

                            {/* Analytics Dashboard */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8">
                                <div className="lg:col-span-4 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-dota-card/30">
                                    <CombatRadar data={data.extended_stats?.playstyle_graph || []} />
                                </div>
                                <div className="lg:col-span-8 rounded-2xl sm:rounded-3xl overflow-hidden shadow-2xl bg-dota-card/30">
                                    <PerformanceTrend matches={matches} />
                                </div>
                            </div>

                            {/* Full Width Lifetime Stats */}
                            <div className="bg-dota-card/30 border border-white/5 p-4 sm:p-8 rounded-[1.5rem] sm:rounded-[2.5rem] backdrop-blur-3xl shadow-2xl">
                                <LifetimeStats stats={data.extended_stats?.lifetime_stats} />
                            </div>

                            {/* Hero Mastery and Recent Matches Side-by-Side */}
                            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                                <div className="lg:col-span-7 bg-dota-card/20 border border-white/5 p-6 rounded-[2rem] backdrop-blur-md">
                                    <HeroMastery heroes={data.extended_stats?.signature_heroes || []} isPublic={!isOwner} />
                                </div>
                                <div className="lg:col-span-5 bg-dota-card/10 border border-white/5 p-6 rounded-[2rem]">
                                    <RecentMatches matches={matches} limit={isOwner ? 10 : 5} />
                                </div>
                            </div>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default Profile;

