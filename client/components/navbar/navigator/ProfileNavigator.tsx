"use client";

import { Icon } from "@iconify/react";
import ProfileMenu from "../navbarMenu/ProfileMenu";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";
import Image from "next/image";

interface ProfileProps {
    loadedUser: {
        name: string;
        email?: string | null;
        image?: string | null;
    };
}
export default function Profile({ loadedUser }: ProfileProps) {
    console.log(loadedUser)
    const [isOpen, setIsOpen] = useState(false);
    const handleClose = () => setIsOpen(false);
    const handleLogout = async () => {
        await authClient.signOut();
        window.location.href = "/";
    };
    return (
        <div className="relative">
            <div 
                onClick={() => setIsOpen(!isOpen)}
                className="relative flex items-center justify-center shrink-0 w-[45px] h-[45px] bg-[#555555] rounded-[48.375px] overflow-hidden cursor-pointer hover:ring-2 hover:ring-metu-yellow/50 transition-all"
            >
                {loadedUser.image ? (
                    <Image height={360} width={360} src={loadedUser.image} alt="Profile" className="w-full h-full object-cover"/>
                ) : (
                    <Icon icon="mdi:account" className="text-white w-[50px] h-[50px] absolute top-[4.5px]" />
                )}
            </div>
            <ProfileMenu 
                isOpen={isOpen} 
                onClose={handleClose} 
                onLogout={handleLogout} 
                user={loadedUser}
            />
        </div>
    );
}