"use client";
import { useState, useEffect } from 'react';
import { useRouter, usePathname } from 'next/navigation';
import { auth } from '@/server/server';
import LanguageSwitcher from '../LanguageSwitcher';
import Link from 'next/link';
import SearchBar from '../SearchBar';
import { Icon } from '@iconify/react';

import Profile from './navigator/ProfileNavigator';
import CartNavigator from './navigator/CartNavigator';
import HistoryNavigator from './navigator/HistoryNavigator';
import CategoriesMenu from './navbarMenu/CategoriesMenu';

interface NavbarProps {
  session : Session;
  showCategories?: boolean;
  className?: string;
}

type Session = typeof auth.$Infer.Session;

export default function Navbar({ session, className }: NavbarProps) {
  const router = useRouter();
  const user = session?.user;
  const pathname = usePathname();

  const showCategories = !pathname.startsWith("/store") && !pathname.startsWith("/dashboard");
  
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [role, setRole] = useState<'GUEST' | 'BUYER' | 'SELLER' | 'ADMIN'>('GUEST');

  const handleHistoryClick = () => {
    router.push("/history");
  };

  const handleCartClick = () => {
    router.push("/cart");
  };

  // const handleLogout = () => {
  //   localStorage.clear();
  //   router.push('/signin');
  // };
  return (
    <nav className={`fixed top-0 z-50 flex flex-col ${className || "w-full"}`}>
      <div className="relative z-[80] h-[81px] w-full glass-morphism border-b border-white/5 flex items-center justify-between px-[89px]">
        <Link href="/products" className="text-4xl font-bold tracking-tighter text-white font-headline hover:text-metu-yellow transition-colors">
          METU
        </Link>
        <SearchBar />
        <div className="flex items-center gap-[15px]">
          {user ? (
            <>
              <button className="relative flex items-center justify-center w-[45px] h-[45px] rounded-full hover:bg-white/5 transition-colors group">
                <Icon 
                  icon="mdi:star-outline"
                  className="text-white group-hover:text-metu-yellow text-[22px] transition-colors" 
                />
              </button>

              <CartNavigator onClick={handleCartClick}/>
              
              <Link href="/store" className="h-[45px] px-4 button-gradient rounded-[50px] text-black font-gotham font-medium text-[14px] hover:scale-105 transition-transform flex items-center justify-center gap-2 whitespace-nowrap">
                <Icon icon="mdi:store-plus-outline" className="text-[18px]" />
                Add Store
              </Link>
              <Profile loadedUser={user}/>
              <LanguageSwitcher />
            </>
          ) : (
            <>
              <CartNavigator onClick={handleCartClick}/>
              <Link href="/auth?type=signin" className="w-[112px] h-[45px] text-white font-gotham font-medium text-[16px] hover:text-metu-yellow transition-colors flex items-center justify-center">
                LOG IN
              </Link>
              <Link href="/auth?type=signup" className="w-[112px] h-[45px] button-gradient rounded-[50px] text-black font-gotham font-medium text-[16px] hover:scale-105 transition-transform flex items-center justify-center">
                Register
              </Link>
              <LanguageSwitcher />
            </>
          )}

          {role === 'ADMIN' && (
            <>
              {/* Wishlist */}
              <button className="relative flex items-center justify-center w-[45px] h-[45px] rounded-full hover:bg-white/5 transition-colors group">
                <Icon icon="mdi:star-outline" className="text-white group-hover:text-metu-yellow text-[22px] transition-colors" />
              </button>

              {/* Cart */}
              <button className="relative flex items-center justify-center w-[45px] h-[45px] rounded-full hover:bg-white/5 transition-colors group">
                <Icon icon="mdi:cart-outline" className="text-white group-hover:text-metu-yellow text-[22px] transition-colors" />
                <span className="absolute top-1 right-1 w-4 h-4 bg-metu-yellow text-black text-[9px] font-black rounded-full flex items-center justify-center">3</span>
              </button>

              {/* Admin Panel */}
              <Link href="/dashboard/admin/analytics" className="h-[45px] px-4 bg-zinc-800 border border-white/10 rounded-[50px] text-white font-gotham font-medium text-[14px] hover:border-metu-yellow/50 hover:text-metu-yellow transition-all flex items-center justify-center gap-2 whitespace-nowrap">
                <Icon icon="mdi:shield-crown-outline" className="text-[18px]" />
                Admin Panel
              </Link>

              {/* Avatar */}

              <LanguageSwitcher />
            </>
          )}

        </div>
      </div>
      {showCategories && <CategoriesMenu />}
    </nav>
  );
};