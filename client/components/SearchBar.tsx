'use client';
import { useState, useEffect } from 'react';
import { Icon } from '@iconify/react';

const SearchBar = () => {
    const searchPlaceholders = [
        "10,000 Robux Giftcard | Roblox",
        "Neo-Tokyo Environment Kit",
        "Ultima UI System v2.0",
        "Mech-Suit Master Concept",
        "Cyberpunk Audio Pack Vol.3",
        "Neon City Shader Bundle",
        "Pro UI Templates 2024",
        "Holographic Display Assets",
    ];

    const PLACEHOLDER_INTERVAL = 5000;
    const [index, setIndex] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const interval = setInterval(() => {
        setVisible(false);
        setTimeout(() => {
            setIndex((prev) => (prev + 1) % searchPlaceholders.length);
            setVisible(true);
        }, 300);
        }, PLACEHOLDER_INTERVAL);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="flex items-center w-[783px] h-[51px] bg-metu-bg rounded-[105px] px-[28px] gap-[20px] overflow-hidden">
        <Icon icon="mdi:search" className="text-metu-yellow text-[20px] shrink-0" />
        <div className="relative flex-1 h-full flex items-center overflow-hidden">
            <input
            type="text"
            className="absolute inset-0 bg-transparent border-none focus:outline-none text-white font-gotham text-[16px] w-full z-10"
            />
            <span
            className="text-white/50 font-gotham text-[16px] pointer-events-none select-none transition-all duration-300 whitespace-nowrap"
            style={{
                opacity: visible ? 1 : 0,
                transform: visible ? 'translateY(0)' : 'translateY(-8px)',
            }}
            >
            {searchPlaceholders[index]}
            </span>
        </div>
        </div>
    );
};

export default SearchBar;