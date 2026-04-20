"use client";
import { Icon } from "@iconify/react";
import Link from "next/link";
import Image from "next/image";

interface ProfileMenuProps {
  isOpen: boolean;
  onClose: () => void;
  onLogout: () => void;
  user: {
    name: string;
    email?: string | null;
    image?: string | null;
  };
}

export default function ProfileMenu({ isOpen, onClose, onLogout, user }: ProfileMenuProps) {
  if (!isOpen) return null;

  return (
    <>
      <div className="fixed inset-0 z-40" onClick={onClose} />
      <div className="absolute top-16 right-0 z-50 w-64 bg-zinc-900 border border-white/10 rounded-2xl shadow-2xl py-2 overflow-hidden">
        <div className="px-4 py-4 border-b border-white/10 flex items-center gap-3">
            <div className="relative flex items-center justify-center shrink-0 w-[45px] h-[45px] bg-[#555555] rounded-[48.375px] overflow-hidden cursor-pointer hover:ring-2 hover:ring-metu-yellow/50 transition-all">
              {user.image ? (
                <Image height={360} width={360} src={user.image} alt="Profile" className="w-12 h-12 rounded-full object-cover border border-white/20"/>
              ) : (
                <Icon icon="mdi:account" className="text-white w-[50px] h-[50px] absolute top-[4.5px]" />
              )}
            </div>
          <div className="flex flex-col overflow-hidden">
            <span className="text-white font-medium truncate">{user.name}</span>
            <span className="text-zinc-400 text-xs font-light truncate">{user.email}</span>
          </div>
        </div>

        <div className="py-2">
          <Link 
            href="/profile"
            onClick={onClose}
            className="flex items-center gap-3 px-5 py-3.5 text-sm text-white hover:bg-white/5 transition-colors"
          >
            <Icon icon="mdi:account-edit-outline" className="text-xl text-zinc-400" />
            Profile Edit
          </Link>
          
          <button 
            onClick={() => { onClose(); onLogout(); }}
            className="flex items-center gap-3 w-full px-5 py-3.5 text-sm text-red-400 hover:bg-white/5 transition-colors"
          >
            <Icon icon="mdi:logout" className="text-xl" />
            Logout
          </button>
        </div>
      </div>
    </>
  );
}