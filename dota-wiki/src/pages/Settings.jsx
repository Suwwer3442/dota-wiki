import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { Settings as SettingsIcon, User, Image, Save, AlertCircle, CheckCircle, ArrowLeft, Trash2 } from 'lucide-react';

const Settings = () => {
    const { user, updateProfile, deleteAccount } = useAuth();
    const navigate = useNavigate();

    const [username, setUsername] = useState(user?.username || '');
    const [avatar, setAvatar] = useState(user?.avatar || '');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [showDeleteConfirm, setShowDeleteConfirm] = useState(false);

    useEffect(() => {
        if (!user) navigate('/login');
    }, [user, navigate]);

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setSuccess('');
        setIsSubmitting(true);

        try {
            await updateProfile(username, avatar);
            setSuccess('Identity protocols updated successfully.');
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.message || 'Failed to update archives.');
        } finally {
            setIsSubmitting(false);
        }
    };

    const handleDelete = async () => {
        try {
            await deleteAccount();
        } catch (err) {
            setError('Complete erasure failed. Contact the Overseer.');
        }
    };

    return (
        <div className="min-h-screen bg-dota-dark py-24 px-6">
            <div className="container mx-auto max-w-2xl">
                <button
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-gray-500 hover:text-white transition-colors mb-8 text-[10px] font-black uppercase tracking-widest"
                >
                    <ArrowLeft size={14} /> Back to Archives
                </button>

                <div className="bg-dota-card/30 border border-white/5 rounded-[1.5rem] sm:rounded-[2.5rem] p-6 sm:p-10 backdrop-blur-3xl shadow-2xl relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-dota-red to-transparent opacity-50" />

                    <div className="flex items-center gap-4 mb-8 sm:mb-12">
                        <div className="p-3 bg-dota-red/10 rounded-2xl border border-dota-red/20 flex-shrink-0">
                            <SettingsIcon className="text-dota-red" size={24} />
                        </div>
                        <div>
                            <h1 className="text-2xl sm:text-3xl font-dota text-white uppercase italic tracking-wider leading-none">Identity <span className="text-dota-red">Settings</span></h1>
                            <p className="text-[9px] sm:text-[10px] text-gray-500 font-black uppercase tracking-widest mt-1">Modify your stored data scrolls.</p>
                        </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-6 sm:space-y-8">
                        {/* Avatar Preview & URL */}
                        <div className="space-y-4">
                            <label className="text-[10px] text-gray-400 uppercase font-black tracking-widest ml-2 flex items-center gap-2">
                                <Image size={12} /> Visual Identifier (Avatar URL)
                            </label>
                            <div className="flex flex-col sm:flex-row items-center gap-4 sm:gap-6">
                                <img
                                    src={avatar || 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'}
                                    className="w-20 h-20 rounded-2xl border-2 border-dota-red/30 shadow-2xl object-cover flex-shrink-0"
                                    onError={(e) => { e.target.src = 'https://cdn.pixabay.com/photo/2015/10/05/22/37/blank-profile-picture-973460_1280.png'; }}
                                />
                                <input
                                    type="text"
                                    placeholder="Enter Image URL"
                                    value={avatar}
                                    onChange={(e) => setAvatar(e.target.value)}
                                    className="w-full sm:flex-1 bg-black/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-dota-red/40 transition-all font-mono"
                                />
                            </div>
                        </div>

                        {/* Username */}
                        <div className="space-y-2">
                            <label className="text-[10px] text-gray-400 uppercase font-black tracking-widest ml-2 flex items-center gap-2">
                                <User size={12} /> Codex Name (Username)
                            </label>
                            <input
                                type="text"
                                placeholder="Archivist Name"
                                value={username}
                                onChange={(e) => setUsername(e.target.value)}
                                className="w-full bg-black/60 border border-white/10 rounded-2xl px-6 py-4 text-white text-sm outline-none focus:border-dota-red/40 transition-all"
                            />
                        </div>

                        {/* Status Messages */}
                        <AnimatePresence>
                            {error && (
                                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                                    className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl text-red-500 text-[9px] font-black uppercase tracking-widest flex items-center gap-3">
                                    <AlertCircle size={14} /> {error}
                                </motion.div>
                            )}
                            {success && (
                                <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }}
                                    className="bg-green-500/10 border border-green-500/20 p-4 rounded-xl text-green-500 text-[9px] font-black uppercase tracking-widest flex items-center gap-3">
                                    <CheckCircle size={14} /> {success}
                                </motion.div>
                            )}
                        </AnimatePresence>

                        <button
                            type="submit"
                            disabled={isSubmitting}
                            className="w-full bg-white text-black hover:bg-dota-red hover:text-white font-black py-4 rounded-2xl transition-all shadow-xl uppercase tracking-[0.4em] text-[10px] flex items-center justify-center gap-2 active:scale-95"
                        >
                            {isSubmitting ? 'Syncing...' : <><Save size={16} /> Save Identity Changes</>}
                        </button>
                    </form>

                    <div className="mt-16 pt-8 border-t border-white/10">
                        <h4 className="text-[10px] text-gray-600 uppercase font-black tracking-widest mb-4">Danger Zone</h4>
                        {!showDeleteConfirm ? (
                            <button
                                onClick={() => setShowDeleteConfirm(true)}
                                className="text-red-500/60 hover:text-red-500 text-[9px] font-black uppercase tracking-widest flex items-center gap-2 transition-all p-2 hover:bg-red-500/5 rounded-lg"
                            >
                                <Trash2 size={12} /> Erase Identity Forever
                            </button>
                        ) : (
                            <div className="bg-red-500/5 border border-red-500/20 p-6 rounded-2xl space-y-4">
                                <p className="text-[10px] text-red-400 font-bold uppercase tracking-widest">Are you absolutely certain? This will delete all your archive status permanently.</p>
                                <div className="flex gap-4">
                                    <button onClick={handleDelete} className="bg-red-600 hover:bg-red-500 text-white px-6 py-2 rounded-lg text-[9px] font-black uppercase tracking-widest transition-all">Yes, Erase Everything</button>
                                    <button onClick={() => setShowDeleteConfirm(false)} className="text-gray-500 hover:text-white text-[9px] font-black uppercase tracking-widest transition-all">Cancel</button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Settings;
