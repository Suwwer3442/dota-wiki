import React from 'react';

class ErrorBoundary extends React.Component {
    constructor(props) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error) {
        return { hasError: true, error };
    }

    componentDidCatch(error, errorInfo) {
        console.error("ErrorBoundary caught an error:", error, errorInfo);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div className="min-h-[40vh] flex flex-col items-center justify-center p-10 bg-dota-card rounded-3xl border border-white/10 text-center max-w-xl mx-auto my-12 shadow-2xl backdrop-blur-xl">
                    <div className="w-16 h-16 bg-red-500/10 rounded-2xl flex items-center justify-center mb-6 border border-red-500/20">
                        <span className="text-3xl animate-pulse">📡</span>
                    </div>
                    <h3 className="text-xl font-dota text-white mb-3 uppercase tracking-wider">Scroll Corruption Detected</h3>
                    <p className="text-gray-500 mb-8 text-xs uppercase tracking-widest leading-relaxed">
                        The specific archives for this entry could not be parsed.
                        <br />Restoring connection to the Foundation...
                    </p>
                    <div className="flex gap-4">
                        <button
                            onClick={() => window.location.reload()}
                            className="bg-white/5 hover:bg-white/10 text-white px-6 py-3 rounded-xl font-black transition-all uppercase tracking-widest text-[10px] border border-white/10"
                        >
                            Retry
                        </button>
                        <a
                            href="/"
                            className="bg-dota-red hover:bg-dota-crimson text-white px-6 py-3 rounded-xl font-black transition-all uppercase tracking-widest text-[10px] shadow-lg"
                        >
                            Return to Home
                        </a>
                    </div>
                </div>
            );
        }

        return this.props.children;
    }
}

export default ErrorBoundary;
