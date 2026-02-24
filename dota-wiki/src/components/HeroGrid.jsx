import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import HeroCard from './HeroCard';

const HeroGrid = ({ heroes }) => {
    return (
        <div
            className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6"
            style={{ contentVisibility: 'auto', contain: 'paint' }}
        >
            <AnimatePresence>
                {(heroes || []).map((hero, index) => (
                    <HeroCard
                        key={hero.remote_id || hero.id}
                        hero={hero}
                        priority={index < 20}
                    />
                ))}
            </AnimatePresence>
        </div>

    );
};

export default React.memo(HeroGrid);
