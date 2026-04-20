"use client";

import { Icon } from "@iconify/react";
import React, { useState } from "react";

interface CartNavigatorProps {
    onClick: () => void; 
}

export default function CartNavigator({onClick} : CartNavigatorProps) {
    const [isMenuOpen, setIsMenuOpen] = useState(false);

    return (
    <button onClick={onClick} className="relative flex items-center justify-center w-[45px] h-[45px] rounded-full hover:bg-white/5 transition-colors group">
        <Icon 
            icon="mdi:cart-outline"
            className="text-white group-hover:text-metu-yellow text-[22px] transition-colors" 
        />
        <span className="absolute top-1 right-1 w-4 h-4 bg-metu-yellow text-black text-[9px] font-black rounded-full flex items-center justify-center">10</span>
    </button>
    );
}