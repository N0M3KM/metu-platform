'use client';
import { useState } from 'react';
import thFlag from '../assets/flags/th.svg';
import usFlag from '../assets/flags/us.svg';
import { Icon } from '@iconify/react';
import Image from 'next/image';

const LanguageSwitcher = () => {
    const languages = [
        { code: 'TH', name: 'Thai', flag: thFlag }, 
        { code: 'EN', name: 'ENG', flag: usFlag },
    ];

    const [isOpen, setIsOpen] = useState(false);
    const [currentLang, setCurrentLang] = useState(languages[1]);

    return (
    <div className="relative"> {/* IMPORTANT: No overflow-hidden here */}
      <div 
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-[116px] h-[44px] bg-metu-bg rounded-[62px] px-3 shadow-lg cursor-pointer"
      >
        <div className="w-[26px] h-[26px] rounded-full overflow-hidden border border-white/10 shrink-0">
          <Image alt='flag' src={currentLang.flag} className="w-full h-full object-cover" />
        </div>
        <span className="text-white font-prompt font-medium text-[20px]">{currentLang.code}</span>
        <Icon icon="mdi:menu-down" className={`text-white text-[24px] ${isOpen ? 'rotate-180' : ''}`} />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <>
          {/* Backdrop with very high z-index to catch clicks */}
          <div className="fixed inset-0 z-[60]" onClick={() => setIsOpen(false)} />
          
          {/* The Menu: z-index must be higher than the Lower Navbar (z-10) */}
          <div className="absolute top-[52px] right-0 w-[140px] bg-metu-bg border border-white/10 rounded-xl py-2 shadow-2xl z-[70] animate-in fade-in zoom-in duration-200">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => {
                  setCurrentLang(lang);
                  setIsOpen(false);
                }}
                className="flex items-center gap-3 w-full px-4 py-2 hover:bg-white/5 text-left"
              >
                <div className="w-[20px] h-[20px] rounded-full overflow-hidden shrink-0 border border-white/10">
                  
                  <Image alt='flag' src={lang.flag} className="w-full h-full object-cover" />
                </div>
                <span className="text-white font-prompt text-sm">{lang.name}</span>
                {currentLang.code === lang.code && (
                  <span className="icon-[mdi--check] text-metu-yellow ml-auto text-lg" />
                )}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
};

export default LanguageSwitcher;