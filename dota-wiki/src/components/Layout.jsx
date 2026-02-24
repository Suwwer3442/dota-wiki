
import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { Menu, Search, User as UserIcon, LogOut, Shield, ChevronDown, Settings as SettingsIcon } from 'lucide-react';
import clsx from 'clsx';
import { UA } from '../constants/locales';
import { useAuth } from '../context/AuthContext';

const Header = ({ isScrolled }) => {
    const location = useLocation();
    const navigate = useNavigate();
    const { user, logout } = useAuth();
    const [dropdownOpen, setDropdownOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const SUPER_ADMIN_ID = '76561199122139110';

    return (
        <>
            <motion.header
                className={clsx(
                    "fixed top-0 left-0 right-0 z-[9999] transition-all duration-300 transform",
                    isScrolled ? "bg-dota-dark/98 backdrop-blur-2xl border-b border-white/10 py-4 shadow-[0_10px_40px_rgba(0,0,0,0.8)]" : "bg-transparent py-6"
                )}
                initial={{ y: -100 }}
                animate={{ y: 0 }}
                transition={{ duration: 0.5, ease: "easeOut" }}
            >
                <div className="container mx-auto px-6 flex items-center justify-between">
                    <div className="flex items-center gap-10">
                        <Link to="/" className="text-xl md:text-2xl font-bold font-dota tracking-widest text-white flex items-center gap-2">
                            <span className="text-dota-red uppercase italic">DOTA</span> ANALYTICS
                        </Link>

                        <nav className="hidden md:flex items-center gap-8">
                            <Link to="/library" className={clsx("hover:text-dota-red transition-all font-black text-[10px] tracking-[0.3em] uppercase", location.pathname.includes('library') ? 'text-dota-red' : 'text-gray-400')}>
                                {UA.nav.library}
                            </Link>
                            {user && (
                                <Link to="/compare" className={clsx("hover:text-dota-red transition-all font-black text-[10px] tracking-[0.3em] uppercase", location.pathname.includes('compare') ? 'text-dota-red' : 'text-gray-400')}>
                                    Comparison Portal
                                </Link>
                            )}
                        </nav>
                    </div>

                    <div className="flex items-center gap-6">
                        {user ? (
                            <div className="relative">
                                <button
                                    onClick={() => setDropdownOpen(!dropdownOpen)}
                                    className="flex items-center gap-3 bg-white/5 hover:bg-white/10 px-4 py-2 rounded-2xl transition-all border border-white/5 group shadow-lg"
                                >
                                    <img src={user.avatar} alt={user.username} className="w-8 h-8 rounded-xl border border-dota-red/40" />
                                    <span className="text-[10px] font-black text-gray-200 hidden sm:block uppercase tracking-widest">{user.username}</span>
                                    <ChevronDown size={14} className={clsx("text-gray-500 transition-transform", dropdownOpen && "rotate-180")} />
                                </button>

                                <AnimatePresence>
                                    {dropdownOpen && (
                                        <motion.div
                                            initial={{ opacity: 0, scale: 0.95, y: 10 }}
                                            animate={{ opacity: 1, scale: 1, y: 0 }}
                                            exit={{ opacity: 0, scale: 0.95, y: 10 }}
                                            className="absolute right-0 mt-3 w-56 bg-dota-card border border-white/10 rounded-2xl shadow-2xl py-3 overflow-hidden backdrop-blur-3xl z-[100]"
                                        >
                                            <div className="px-4 py-2 mb-2 border-b border-white/5">
                                                <p className="text-[8px] text-gray-600 uppercase font-black tracking-widest">Active Identity</p>
                                                <p className="text-[10px] text-white font-black truncate uppercase">{user.username}</p>
                                            </div>
                                            <Link
                                                to={`/player/${user.steamId}`}
                                                className="flex items-center gap-3 px-4 py-4 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest transition-colors"
                                                onClick={() => setDropdownOpen(false)}
                                            >
                                                <UserIcon size={16} className="text-dota-red" /> My Core Archive
                                            </Link>
                                            <Link
                                                to="/settings"
                                                className="flex items-center gap-3 px-4 py-4 hover:bg-white/5 text-[10px] font-black uppercase tracking-widest transition-colors"
                                                onClick={() => setDropdownOpen(false)}
                                            >
                                                <SettingsIcon size={16} className="text-gray-400" /> Identity Settings
                                            </Link>
                                            {user.steamId === SUPER_ADMIN_ID && (
                                                <Link
                                                    to="/admin"
                                                    className="flex items-center gap-3 px-4 py-4 hover:bg-yellow-500/10 text-[10px] font-black uppercase tracking-widest transition-colors text-yellow-500"
                                                    onClick={() => setDropdownOpen(false)}
                                                >
                                                    <Shield size={16} /> Overseer Panel
                                                </Link>
                                            )}
                                            <button
                                                onClick={() => { logout(); setDropdownOpen(false); }}
                                                className="w-full flex items-center gap-3 px-4 py-4 hover:bg-red-500/10 text-[10px] font-black uppercase tracking-widest transition-colors text-red-500 text-left border-t border-white/5 mt-2"
                                            >
                                                <LogOut size={16} /> Terminate Session
                                            </button>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>
                        ) : (
                            <Link to="/login" className="bg-white/5 hover:bg-white/10 px-5 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest text-white transition-all border border-white/10 hidden sm:block">
                                My Stats
                            </Link>
                        )}

                        <button
                            onClick={() => setMobileMenuOpen(true)}
                            className="md:hidden p-2 hover:bg-white/5 rounded-full transition-colors text-white"
                        >
                            <Menu size={22} />
                        </button>
                    </div>
                </div>
            </motion.header>

            {/* Mobile Menu Overlay */}
            <AnimatePresence>
                {mobileMenuOpen && (
                    <>
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0 }}
                            onClick={() => setMobileMenuOpen(false)}
                            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-[10000]"
                        />
                        <motion.div
                            initial={{ x: '100%' }}
                            animate={{ x: 0 }}
                            exit={{ x: '100%' }}
                            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                            className="fixed top-0 right-0 bottom-0 w-[80%] max-w-sm bg-dota-dark z-[10001] shadow-2xl p-8 flex flex-col"
                        >
                            <div className="flex justify-between items-center mb-12">
                                <span className="font-dota text-white tracking-widest text-sm uppercase italic">Archive Hub</span>
                                <button onClick={() => setMobileMenuOpen(false)} className="text-gray-500 hover:text-white uppercase font-black text-[10px] tracking-widest">Close</button>
                            </div>

                            <nav className="flex flex-col gap-6">
                                <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-dota text-white uppercase italic tracking-widest border-b border-white/5 pb-4">Home</Link>
                                <Link to="/library" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-dota text-white uppercase italic tracking-widest border-b border-white/5 pb-4">Library</Link>
                                {user && (
                                    <Link to="/compare" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-dota text-white uppercase italic tracking-widest border-b border-white/5 pb-4">Compare</Link>
                                )}
                                {!user && (
                                    <Link to="/login" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-dota text-dota-red uppercase italic tracking-widest border-b border-white/5 pb-4">Login</Link>
                                )}
                            </nav>

                            <div className="mt-auto space-y-4">
                                {user && (
                                    <div className="flex items-center gap-4 bg-white/5 p-4 rounded-2xl border border-white/5 mb-8">
                                        <img src={user.avatar} className="w-12 h-12 rounded-xl border border-dota-red/40" />
                                        <div>
                                            <p className="text-[8px] text-gray-500 uppercase font-black tracking-widest">Logged in As</p>
                                            <p className="text-sm text-white font-black uppercase">{user.username}</p>
                                        </div>
                                    </div>
                                )}
                                <p className="text-[8px] text-gray-600 uppercase font-black tracking-[0.3em] text-center italic">Archive Terminal v7.35</p>
                            </div>
                        </motion.div>
                    </>
                )}
            </AnimatePresence>
        </>
    );
};

const Layout = ({ children }) => {
    const [isScrolled, setIsScrolled] = useState(false);
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener('scroll', handleScroll, { passive: true });
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    return (
        <div className="min-h-screen text-white bg-dota-dark scroll-smooth">
            <Header isScrolled={!isHome || isScrolled} />
            <main className={clsx("w-full transition-all duration-500", !isHome && "pt-24")}>
                {children}
            </main>
        </div>
    );
};

export default Layout;
