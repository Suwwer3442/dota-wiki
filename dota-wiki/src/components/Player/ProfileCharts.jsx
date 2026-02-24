import React, { memo } from 'react';
import {
    Chart as ChartJS,
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
} from 'chart.js';
import { Radar, Line, Bar } from 'react-chartjs-2';

ChartJS.register(
    RadialLinearScale,
    PointElement,
    LineElement,
    Filler,
    Tooltip,
    Legend,
    CategoryScale,
    LinearScale,
    BarElement,
    Title
);

export const CombatRadar = memo(({ data, isPublic }) => {
    // Convert our data format to Chart.js
    // Expected input data: [{ subject: '...', A: value }, ...]
    const labels = data.map(d => d.subject);
    const values = data.map(d => d.A);

    const chartData = {
        labels: labels,
        datasets: [
            {
                label: 'Combat Metrics',
                data: values,
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderColor: 'rgba(239, 68, 68, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(239, 68, 68, 1)',
                pointBorderColor: '#fff',
                pointHoverBackgroundColor: '#fff',
                pointHoverBorderColor: 'rgba(239, 68, 68, 1)',
            },
        ],
    };

    const options = {
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: { color: '#9ca3af', font: { size: 10 } },
                ticks: { display: false, stepSize: 20 },
                suggestedMin: 0,
                suggestedMax: 100,
            },
        },
        plugins: {
            legend: { display: false },
        },
        maintainAspectRatio: false,
    };

    return (
        <div className="bg-dota-card/50 border border-white/5 rounded-3xl p-6 backdrop-blur-xl h-full flex flex-col">
            <h3 className="text-white font-dota uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
                <span className="w-1 h-4 bg-dota-red rounded-full" />
                Combat Signature
            </h3>
            <div className="flex-grow min-h-[200px] sm:min-h-[250px] relative">
                <Radar data={chartData} options={options} />
            </div>
        </div>
    );
});

export const PerformanceTrend = memo(({ matches }) => {
    // Take last 20 matchesGPM/XPM
    const recentMatches = [...matches].reverse();
    const labels = recentMatches.map((_, i) => `#${i + 1}`);
    const gpm = recentMatches.map(m => m.gold_per_min);
    const xpm = recentMatches.map(m => m.xp_per_min);

    const chartData = {
        labels: labels,
        datasets: [
            {
                label: 'GPM',
                data: gpm,
                borderColor: '#fbbf24',
                backgroundColor: 'rgba(251, 191, 36, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 2,
            },
            {
                label: 'XPM',
                data: xpm,
                borderColor: '#3b82f6',
                backgroundColor: 'rgba(59, 130, 246, 0.1)',
                fill: true,
                tension: 0.4,
                borderWidth: 2,
            },
        ],
    };

    const options = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                labels: { color: '#9ca3af', font: { size: 10, weight: 'bold' }, usePointStyle: true },
                position: 'top',
            },
            tooltip: {
                backgroundColor: 'rgba(0, 0, 0, 0.8)',
                titleFont: { size: 12 },
                bodyFont: { size: 12 },
                padding: 12,
                displayColors: true,
            }
        },
        scales: {
            x: {
                ticks: { color: '#4b5563', font: { size: 9 } },
                grid: { display: false }
            },
            y: {
                ticks: { color: '#4b5563', font: { size: 9 } },
                grid: { color: 'rgba(255, 255, 255, 0.05)' }
            },
        },
    };

    return (
        <div className="bg-dota-card/50 border border-white/5 rounded-3xl p-6 backdrop-blur-xl h-full flex flex-col">
            <h3 className="text-white font-dota uppercase tracking-widest text-sm mb-6 flex items-center gap-2">
                <span className="w-1 h-4 bg-yellow-500 rounded-full" />
                Efficiency Trends
            </h3>
            <div className="flex-grow min-h-[250px] relative">
                <Line data={chartData} options={options} />
            </div>
        </div>
    );
});

export const DualCombatRadar = memo(({ player1, player2 }) => {
    // player1: { name: '...', data: [...] }, player2: { name: '...', data: [...] }
    const labels = player1.data.map(d => d.subject);
    const p1Values = player1.data.map(d => d.A);
    const p2Values = player2.data.map(d => d.A);

    const chartData = {
        labels: labels,
        datasets: [
            {
                label: player1.name,
                data: p1Values,
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                borderColor: 'rgba(239, 68, 68, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(239, 68, 68, 1)',
                pointBorderColor: '#fff',
            },
            {
                label: player2.name,
                data: p2Values,
                backgroundColor: 'rgba(59, 130, 246, 0.2)',
                borderColor: 'rgba(59, 130, 246, 1)',
                borderWidth: 2,
                pointBackgroundColor: 'rgba(59, 130, 246, 1)',
                pointBorderColor: '#fff',
            },
        ],
    };

    const options = {
        scales: {
            r: {
                angleLines: { color: 'rgba(255, 255, 255, 0.1)' },
                grid: { color: 'rgba(255, 255, 255, 0.1)' },
                pointLabels: { color: '#9ca3af', font: { size: 10, weight: 'bold' } },
                ticks: { display: false, stepSize: 20 },
                suggestedMin: 0,
                suggestedMax: 100,
            },
        },
        plugins: {
            legend: {
                labels: { color: '#fff', font: { size: 10, family: 'Dota' } },
                position: 'top'
            },
        },
        maintainAspectRatio: false,
    };

    return (
        <div className="bg-dota-card/50 border border-white/5 rounded-[2.5rem] p-8 backdrop-blur-3xl h-full flex flex-col shadow-2xl">
            <h3 className="text-white font-dota uppercase tracking-widest text-sm mb-10 flex items-center gap-3">
                <span className="w-1.5 h-6 bg-gradient-to-b from-dota-red to-blue-500 rounded-full" />
                Style Comparison
            </h3>
            <div className="flex-grow min-h-[300px] sm:min-h-[400px] relative">
                <Radar data={chartData} options={options} />
            </div>
        </div>
    );
});
