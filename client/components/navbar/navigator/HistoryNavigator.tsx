"use client";

import { Icon } from "@iconify/react";
import { useState } from "react";

interface HistoryNavigatorProps {
    onClick: () => void; 
}

export default function HistoryNavigator({onClick} : HistoryNavigatorProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
    <button onClick={onClick} className="relative flex items-center justify-center w-[45px] h-[45px] rounded-full hover:bg-white/5 transition-colors group">
        <Icon 
            icon="mdi:star-outline"
            className="text-white group-hover:text-metu-yellow text-[22px] transition-colors" 
        />
    </button>
    );
}