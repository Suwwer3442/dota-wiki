
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Shield, AlertTriangle, UserCheck, Bug, Terminal, Users, Search } from 'lucide-react';
import { useDota } from '../context/DotaContext';
import { adminService } from '../services/api';

const Admin = () => {
    const { user } = useDota();
    const [logs, setLogs] = useState({ reports: [], system: {} });
    const [loading, setLoading] = useState(true);
    const SUPER_ADMIN_ID = '76561199122139110';

    useEffect(() => {
        if (user?.steamId === SUPER_ADMIN_ID) {
            adminService.reportError('admin_access', user.username, 'Admin Panel opened');
            fetchLogs();
        }
    }, [user]);

    const fetchLogs = async () => {
        try {
            const data = await adminService.getLogs();
            setLogs(data);
        } catch (e) {
            console.error("Failed to fetch logs");
        } finally {
            setLoading(false);
        }
    };

    // STEALH SECURITY: return 404 if not exactly the super admin
    if (!user || user.steamId !== SUPER_ADMIN_ID) {
        return (
            <div className="container mx-auto px-6 py-24 text-center">
                <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                    <h1 className="text-6xl font-dota text-white mb-4 uppercase tracking-tighter">404</h1>
                    <h2 className="text-2xl font-dota text-gray-400 mb-8 uppercase">Chronicle Path Lost</h2>
                    <Link to="/" className="bg-dota-red text-white px-8 py-3 rounded-full font-bold uppercase tracking-widest text-xs inline-block hover:bg-dota-crimson transition-all">Return to Fountain</Link>
                </motion.div>
            </div>
        );
    }

    return (
        <div className="container mx-auto px-6 py-12">
            <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-dota-card border border-white/5 rounded-2xl p-8 shadow-2xl"
            >
                <div className="flex items-center justify-between mb-8 border-b border-white/5 pb-6">
                    <div className="flex items-center gap-4">
                        <Shield className="text-yellow-500" size={32} />
                        <h1 className="text-3xl font-dota text-white uppercase tracking-tighter">Council Chambers</h1>
                    </div>
                    <button
                        onClick={fetchLogs}
                        className="bg-white/5 hover:bg-white/10 text-gray-400 px-4 py-2 rounded-lg text-xs font-bold transition-all uppercase tracking-widest border border-white/5"
                    >
                        Refresh Logs
                    </button>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
                    {/* Column 1: System Stats */}
                    <div className="space-y-6">
                        <div className="bg-black/40 p-6 rounded-xl border border-white/10 shadow-lg">
                            <h3 className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4 flex items-center gap-2">
                                <UserCheck size={14} className="text-dota-green" /> Authority Level
                            </h3>
                            <div className="flex items-center gap-4">
                                <img src={user.avatar} alt="Admin" className="w-14 h-14 rounded-full border-2 border-yellow-500/50 shadow-[0_0_15px_rgba(234,179,8,0.2)]" />
                                <div>
                                    <p className="text-white font-black tracking-tight">{user.username}</p>
                                    <p className="text-yellow-500 text-[10px] font-mono font-bold">SUPERADMIN_ROOT</p>
                                </div>
                            </div>
                        </div>

                        <div className="bg-black/40 p-6 rounded-xl border border-white/10 shadow-lg">
                            <h3 className="text-gray-400 text-[10px] font-bold uppercase tracking-[0.2em] mb-4">Core Systems</h3>
                            <div className="space-y-3">
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-500 font-bold uppercase">Mainframe</span>
                                    <span className="text-dota-green text-[10px] font-mono font-bold">ONLINE</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-500 font-bold uppercase">Steam Relay</span>
                                    <span className="text-dota-green text-[10px] font-mono font-bold">ACTIVE</span>
                                </div>
                                <div className="flex items-center justify-between">
                                    <span className="text-xs text-gray-500 font-bold uppercase">Uptime</span>
                                    <span className="text-white/60 text-[10px] font-mono font-bold">{Math.floor(logs.system.uptime || 0)}s</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Column 2: Logged Users */}
                    <div className="bg-black/40 rounded-xl border border-white/10 overflow-hidden shadow-lg h-[600px] flex flex-col">
                        <div className="p-4 bg-white/5 border-b border-white/5">
                            <h3 className="text-gray-300 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <Users size={14} className="text-blue-400" /> User Sessions
                            </h3>
                        </div>
                        <div className="flex-grow overflow-y-auto p-4 space-y-3 font-mono text-[11px]">
                            {(logs.loginLogs || []).length === 0 ? (
                                <div className="h-full flex items-center justify-center text-gray-600 italic">No active sessions.</div>
                            ) : (
                                logs.loginLogs.map((item, idx) => (
                                    <div key={idx} className="p-3 bg-blue-500/5 border border-blue-500/10 rounded">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-blue-400 font-bold">{item.identifier}</span>
                                            <span className="text-gray-600 italic">{new Date(item.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                        <p className="text-gray-500">{item.error}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Column 3: Search History */}
                    <div className="bg-black/40 rounded-xl border border-white/10 overflow-hidden shadow-lg h-[600px] flex flex-col">
                        <div className="p-4 bg-white/5 border-b border-white/5">
                            <h3 className="text-gray-300 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <Search size={14} className="text-yellow-500" /> Search Activity
                            </h3>
                        </div>
                        <div className="flex-grow overflow-y-auto p-4 space-y-3 font-mono text-[11px]">
                            {(logs.searchHistory || []).length === 0 ? (
                                <div className="h-full flex items-center justify-center text-gray-600 italic">No search data.</div>
                            ) : (
                                logs.searchHistory.map((item, idx) => (
                                    <div key={idx} className="p-3 bg-yellow-500/5 border border-yellow-500/10 rounded">
                                        <div className="flex justify-between items-center mb-1">
                                            <span className="text-yellow-500 font-bold">{item.identifier}</span>
                                            <span className="text-gray-600 italic">{new Date(item.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                        <p className="text-gray-500">ID Source: Home</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>

                    {/* Column 4: Error Reports */}
                    <div className="bg-black/40 rounded-xl border border-white/10 overflow-hidden shadow-lg h-[600px] flex flex-col">
                        <div className="p-4 bg-white/5 border-b border-white/5 flex items-center justify-between">
                            <h3 className="text-gray-300 text-xs font-bold uppercase tracking-widest flex items-center gap-2">
                                <Terminal size={14} className="text-dota-red" /> Incident Reports
                            </h3>
                            <span className="bg-dota-red/20 text-dota-red text-[10px] px-2 py-0.5 rounded font-bold">{logs.reports.length} ISSUES</span>
                        </div>

                        <div className="flex-grow overflow-y-auto p-4 space-y-3 font-mono text-[11px]">
                            {logs.reports.length === 0 ? (
                                <div className="h-full flex items-center justify-center text-gray-600 italic">
                                    No incidents detected.
                                </div>
                            ) : (
                                logs.reports.map((report, idx) => (
                                    <div key={idx} className="p-3 bg-white/5 border border-white/5 rounded hover:bg-white/10 transition-colors">
                                        <div className="flex items-center justify-between mb-1">
                                            <span className="text-dota-red font-bold">[{report.type.toUpperCase()}]</span>
                                            <span className="text-gray-600 italic">{new Date(report.timestamp).toLocaleTimeString()}</span>
                                        </div>
                                        <p className="text-gray-300 mb-1">Target: <span className="text-white">{report.identifier}</span></p>
                                        <p className="text-gray-500 break-all">{report.error}</p>
                                    </div>
                                ))
                            )}
                        </div>
                    </div>
                </div>
            </motion.div>
        </div>
    );
};

export default Admin;
