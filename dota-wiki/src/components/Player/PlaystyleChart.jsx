import React from 'react';
import { ResponsiveContainer, RadarChart, PolarGrid, PolarAngleAxis, PolarRadiusAxis, Radar, Legend } from 'recharts';
import { UA } from '../../constants/locales';

const PlaystyleChart = ({ data, isPublic }) => {
    // Check if data is valid and has at least one entry with a value
    const hasData = Array.isArray(data) && data.length > 0 && data.some(item => item.A > 0);

    if (!hasData) {
        return (
            <div className="bg-dota-card p-6 rounded-xl border border-white/10 h-full flex flex-col items-center justify-center min-h-[350px]">
                <h3 className="text-xl font-dota text-white mb-2 self-start flex items-center gap-2">
                    <span className="w-1 h-6 bg-dota-purple block" />
                    PLAYSTYLE Archive
                </h3>
                <div className="flex-1 flex flex-col items-center justify-center text-gray-500 space-y-4">
                    <div className="w-16 h-16 rounded-full border-2 border-dashed border-gray-700 flex items-center justify-center">
                        <span className="text-2xl italic">?</span>
                    </div>
                    <p className="font-dota text-[10px] uppercase tracking-widest italic opacity-50">Archive Data Sync Pending...</p>
                </div>
            </div>
        );
    }

    // Tiered Logic: Public view only shows 3 basic dimensions
    const publicAxes = ['Fighting', 'Farming', 'Strategy / Utility'];
    const chartData = isPublic
        ? data.filter(d => publicAxes.includes(d.subject))
        : data;

    return (
        <div className={`flex flex-col items-center justify-center w-full h-full ${isPublic ? '' : 'bg-dota-card rounded-3xl border border-white/5 p-6 shadow-2xl backdrop-blur-md'}`}>
            <h3 className={`font-dota text-white mb-2 self-start flex items-center gap-3 ${isPublic ? 'text-[10px] opacity-70' : 'text-xl'}`}>
                <span className={`bg-dota-purple rounded-full shadow-[0_0_10px_rgba(168,85,247,0.5)] ${isPublic ? 'w-1 h-3' : 'w-1.5 h-6'}`} />
                {isPublic ? 'SURFACE RADAR' : 'DEEP ANALYTICS'}
            </h3>
            <div className="w-full flex-grow relative min-h-0">
                <ResponsiveContainer width="100%" height="100%">
                    <RadarChart cx="50%" cy="50%" outerRadius={isPublic ? "55%" : "70%"} data={chartData}>
                        <PolarGrid stroke="#333" />
                        <PolarAngleAxis dataKey="subject" tick={{ fill: '#9ca3af', fontSize: isPublic ? 8 : 12 }} />
                        <Radar
                            name="Performance"
                            dataKey="A"
                            stroke="#FF3C3C"
                            fill="#FF3C3C"
                            fillOpacity={0.4}
                        />
                    </RadarChart>
                </ResponsiveContainer>
            </div>
        </div>
    );
};

export default PlaystyleChart;

