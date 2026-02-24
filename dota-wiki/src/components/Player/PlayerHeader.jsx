import React from 'react';
import { motion } from 'framer-motion';
import { UA } from '../../constants/locales';
import { Copy, CheckCircle2 } from 'lucide-react';
import { PLACEHOLDER_IMG } from '../../utils/AssetUtils';


const PlayerHeader = ({ profile, winLoss }) => {
    // Safe defaults if data is missing
    const { avatar = '', personaname = 'Unknown', account_id = '', rank = 'Unranked' } = profile || {};
    const { win = 0, lose = 0 } = winLoss || {};
    const total = win + lose;
    const winRate = total > 0 ? ((win / total) * 100).toFixed(1) : null;
    const winRateDisplay = winRate !== null ? `${winRate}%` : 'N/A';

    const [copied, setCopied] = React.useState(false);

    const copyToClipboard = () => {
        navigator.clipboard.writeText(account_id.toString());
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    // Rank tier logic: rank is usually a string like "74" or "Unranked"
    // First digit is the tier (1-8), second is stars (1-5)
    const rankTierId = typeof rank === 'number' ? Math.floor(rank / 10) : (rank && !isNaN(parseInt(rank)) ? Math.floor(parseInt(rank) / 10) : null);
    const medalUrl = rankTierId ? `https://www.opendota.com/assets/images/dota2/rank_tier/${rankTierId}.png` : null;



    return (
        <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="bg-dota-card p-6 rounded-xl border border-white/10 flex flex-col md:flex-row items-center gap-6 mb-6"
        >
            {/* Avatar */}
            <div className="relative">
                <div className="w-24 h-24 md:w-32 md:h-32 rounded-full overflow-hidden border-4 border-dota-charcoal shadow-2xl relative z-10 bg-gray-900">
                    <img
                        src={avatar || 'https://www.dotabuff.com/assets/logo-dota-2-2023-eb3e99709d73d7499d630b05b38ed3fd487e41695275811d04499d82121e784f.png'}
                        alt={personaname}
                        className="w-full h-full object-cover"
                        onError={(e) => { e.target.src = PLACEHOLDER_IMG; }}
                    />
                </div>

                <div className="absolute inset-0 bg-dota-red/20 blur-xl rounded-full -z-0" />
            </div>

            {/* Info */}
            <div className="flex-1 text-center md:text-left">
                <div className="flex flex-col md:flex-row items-center gap-3 mb-2">
                    <h1 className="text-3xl md:text-5xl font-dota text-white uppercase tracking-tighter">{personaname}</h1>
                    {medalUrl && (
                        <div className="w-12 h-12 md:w-16 md:h-16 relative">
                            <img src={medalUrl} alt="Rank Medal" className="w-full h-full object-contain" onError={(e) => e.target.style.display = 'none'} />
                        </div>
                    )}
                </div>

                <div className="flex items-center justify-center md:justify-start gap-2 text-gray-400 group">
                    <p className="font-mono text-sm tracking-widest uppercase">Steam ID: {account_id}</p>
                    <button
                        onClick={copyToClipboard}
                        className="p-1 hover:text-white transition-colors relative"
                        title="Copy Steam ID"
                    >
                        {copied ? <CheckCircle2 size={14} className="text-green-500" /> : <Copy size={14} />}
                    </button>
                </div>


                {/* Win/Loss Bar */}
                <div className="mt-4 max-w-md mx-auto md:mx-0">
                    <div className="flex justify-between text-sm uppercase font-bold text-gray-400 mb-1">
                        <span className="text-green-500">{win} {UA.player.wins}</span>
                        <span className="text-dota-red">{lose} {UA.player.losses}</span>
                    </div>
                    <div className="h-4 bg-gray-800 rounded-full overflow-hidden flex relative">
                        <div
                            style={{ width: `${winRate || 0}%` }}
                            className="h-full bg-gradient-to-r from-green-600 to-green-400"
                        />
                        <div className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-white drop-shadow-md">
                            {winRateDisplay} WR
                        </div>

                    </div>
                </div>
            </div>

            {/* Simple Rank Display */}
            <div className="flex flex-col items-center bg-white/5 p-4 rounded-xl border border-white/10 min-w-[120px]">
                <span className="text-xs text-gray-500 uppercase tracking-widest mb-1">{UA.player.rankTier}</span>
                <span className="text-xl font-dota text-white">{rank === 'Unranked' ? 'UNRANKED' : rank}</span>
            </div>

        </motion.div>
    );
};

export default PlayerHeader;
