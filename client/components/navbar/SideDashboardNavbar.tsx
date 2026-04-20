"use client";

import { useState, useEffect } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@iconify/react';

interface SubNavItem { label: string; to: string; }
interface NavItem { icon: string; label: string; to?: string; subItems?: SubNavItem[]; }
interface SideNavbarProps { dashboardTitle: string; items: NavItem[]; }

// SidebarItem — resolve full URL inside component
const SidebarItem = ({ icon, label, to, isOpen, subItems, onSelect }: any) => {
  const pathname = usePathname()
  const params = useParams()
  const storeId = params?.storeId as string

  // Build full URL from relative path
  const fullTo = to?.startsWith('/') ? to : `/dashboard/${storeId}/${to}`

  const [isActive, setIsActive] = useState(false)
  const [isSubActive, setIsSubActive] = useState(false)

  useEffect(() => {
    setIsActive(pathname === fullTo || pathname.startsWith(`${fullTo}/`))
    setIsSubActive(!!subItems?.some((s: any) => {
      const fullSub = s.to?.startsWith('/') ? s.to : `/dashboard/${storeId}/${s.to}`
      return pathname === fullSub || pathname.startsWith(`${fullSub}/`)
    }))
  }, [pathname, fullTo, storeId, subItems])

  return (
    <div className="w-full">
      <Link
        href={fullTo ?? '#'}
        onClick={() => onSelect(label)}
        className={`flex items-center gap-3 px-4 py-3 rounded-lg font-gotham text-sm font-medium transition-all ${
          isActive
            ? 'bg-zinc-900 text-metu-yellow border-l-2 border-metu-yellow'
            : isOpen || isSubActive
            ? 'bg-zinc-900/50 text-white'
            : 'text-zinc-400 hover:text-white hover:bg-zinc-900'
        }`}
      >
        <Icon icon={icon} className="w-5 h-5" />
        <span className="flex-1">{label}</span>
        {subItems?.length > 0 && (
          <Icon icon="mdi:chevron-down" className={`w-4 h-4 transition-transform ${isOpen ? 'rotate-180' : ''}`} />
        )}
      </Link>

      {subItems?.length > 0 && isOpen && (
        <div className="ml-4 mt-1 space-y-1 border-l border-zinc-800 pl-3">
          {subItems.map((sub: SubNavItem) => {
            const fullSubTo = sub.to?.startsWith('/') ? sub.to : `/dashboard/${storeId}/${sub.to}`
            return (
              <Link
                key={sub.label}
                href={fullSubTo}
                className={`block px-3 py-2 rounded-lg text-sm transition-all ${
                  pathname === fullSubTo ? 'text-metu-yellow bg-zinc-900/30' : 'text-zinc-400 hover:text-white'
                }`}
              >
                {sub.label}
              </Link>
            )
          })}
        </div>
      )}
    </div>
  );
};

export default function SideNavbar({ dashboardTitle, items }: SideNavbarProps) {
  const pathname = usePathname();
  const [openItem, setOpenItem] = useState<string | null>(null);

  // ✅ Set initial open state after hydration
  useEffect(() => {
    const activeParent = items.find((i) =>
      i.subItems?.some((s) => pathname === s.to || pathname.startsWith(`${s.to}/`))
    );
    setOpenItem(activeParent?.label ?? null);
  }, [pathname, items]);

  const handleSelect = (label: string) => {
    const item = items.find((i) => i.label === label);
    if (item?.subItems?.length) {
      setOpenItem(prev => (prev === label ? null : label));
    }
  };

  return (
    <aside className="h-screen w-64 fixed left-0 top-0 z-40 bg-black border-r border-metu-yellow/10 flex flex-col py-8 px-4 font-gotham">
      <div className="mb-8 px-4">
        <Link href="/product" className="text-metu-yellow font-black uppercase tracking-widest text-xs">
          {dashboardTitle}
        </Link>
      </div>
      <nav className="flex-1 space-y-2">
        {items.map((item) => (
          <SidebarItem
            key={item.label}
            {...item}
            isOpen={openItem === item.label}
            onSelect={handleSelect}
          />
        ))}
      </nav>
    </aside>
  );
}