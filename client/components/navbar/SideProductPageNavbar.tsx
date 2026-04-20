"use client";

import { useState } from 'react';
import { Icon } from '@iconify/react'; // 1. Import Icon component

interface FilterItem {
  name: string;
  icon: string;
  activeIcon: string;
}

const filters: FilterItem[] = [
  // 2. Change class names to Iconify identifiers
  { name: 'All Products', icon: 'mdi:view-grid-outline', activeIcon: 'mdi:view-grid' },
  { name: 'Templates', icon: 'mdi:file-code-outline', activeIcon: 'mdi:file-code' },
  { name: 'Graphics', icon: 'mdi:palette-outline', activeIcon: 'mdi:palette' },
  { name: 'Audio', icon: 'mdi:volume-high', activeIcon: 'mdi:volume-high' },
  { name: 'Software', icon: 'mdi:laptop', activeIcon: 'mdi:laptop' },
];

const sortOptions = ['Famous/Trending', 'Most Sales', 'Top Rated'];
const priceOptions = ['FREE', 'Lowest Price', 'Highest Price'];

const Checkbox = ({ label, checked, onChange }: { label: string; checked: boolean; onChange: () => void }) => (
  <label className="flex items-center gap-3 cursor-pointer group" onClick={onChange}>
    <div className={`w-4 h-4 rounded border flex items-center justify-center shrink-0 transition-all ${
      checked ? 'bg-metu-yellow border-metu-yellow' : 'border-zinc-700 group-hover:border-zinc-500'
    }`}>
      {checked && <Icon icon="mdi:check" className="text-black text-[10px]" />}
    </div>
    <span className={`text-[12px] font-bold transition-colors ${
      checked ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'
    }`}>
      {label}
    </span>
  </label>
);

const SectionLabel = ({ label }: { label: string }) => (
  <p className="text-[9px] font-black uppercase tracking-[0.2em] text-zinc-600 mb-3">{label}</p>
);

const ProductPageSideNavbar = () => {
  const [activeFilter, setActiveFilter] = useState('All Products');
  const [sortChecked, setSortChecked] = useState<string[]>([]);
  const [priceChecked, setPriceChecked] = useState<string[]>([]);
  const [budget, setBudget] = useState(500);
  const [budgetInput, setBudgetInput] = useState('');

  const toggleSort = (val: string) =>
    setSortChecked((prev) => prev.includes(val) ? prev.filter((v) => v !== val) : [...prev, val]);

  const togglePrice = (val: string) => {
    setPriceChecked((prev) => prev.includes(val) ? prev.filter((v) => v !== val) : [val]);
  };

  const handleReset = () => {
    setActiveFilter('All Products');
    setSortChecked([]);
    setPriceChecked([]);
    setBudget(500);
    setBudgetInput('');
  };

  return (
    <aside className="h-[calc(100vh-128px)] w-64 fixed left-0 top-[128px] bg-[#0a0a0a] border-r border-white/5 flex flex-col font-gotham overflow-y-auto scrollbar-hide">
      
      {/* Header */}
      <div className="px-6 pt-8 mb-6">
        <h3 className="text-white text-[18px] font-black uppercase tracking-tighter">Filters</h3>
        <p className="text-zinc-500 text-[10px] font-bold uppercase tracking-widest mt-1">Refine your search</p>
      </div>

      {/* Category Nav */}
      <nav className="space-y-1 px-3">
        {filters.map((item) => {
          const isActive = activeFilter === item.name;
          return (
            <button
              key={item.name}
              onClick={() => setActiveFilter(item.name)}
              className={`flex items-center gap-4 py-3 px-4 rounded-xl transition-all duration-300 cursor-pointer relative group w-full ${
                isActive
                  ? 'bg-zinc-900 text-metu-yellow border-l-4 border-metu-yellow'
                  : 'text-zinc-500 hover:bg-zinc-900/50 hover:text-white'
              }`}
            >
              {/* 3. Use Icon component instead of span */}
              <Icon 
                icon={isActive ? item.activeIcon : item.icon} 
                className={`text-xl transition-transform duration-300 group-hover:scale-110 ${
                  isActive ? 'text-metu-yellow' : ''
                }`} 
              />
              <span className={`text-[12px] font-black uppercase tracking-tight ${
                isActive ? 'text-white' : 'group-hover:text-zinc-200'
              }`}>
                {item.name}
              </span>
              {isActive && <div className="absolute right-4 w-1.5 h-1.5 bg-metu-yellow rounded-full shadow-[0_0_10px_#FFD16C]" />}
            </button>
          );
        })}
      </nav>

      <div className="mx-6 my-5 border-t border-white/5" />

      {/* Stats & Sorting */}
      <div className="px-6 mb-5">
        <SectionLabel label="Stats & Sorting" />
        <div className="space-y-3">
          {sortOptions.map((opt) => (
            <Checkbox
              key={opt}
              label={opt}
              checked={sortChecked.includes(opt)}
              onChange={() => toggleSort(opt)}
            />
          ))}
        </div>
      </div>

      <div className="mx-6 mb-5 border-t border-white/5" />

      {/* Prices */}
      <div className="px-6 mb-5">
        <SectionLabel label="Prices" />
        <div className="space-y-3">
          {priceOptions.map((opt) => (
            <Checkbox
              key={opt}
              label={opt}
              checked={priceChecked.includes(opt)}
              onChange={() => togglePrice(opt)}
            />
          ))}
        </div>
      </div>

      {/* Budget */}
      <div className="px-6 mb-5">
        <SectionLabel label="Budget" />
        <div className="mb-3">
          <input
            type="range"
            min={0}
            max={1000}
            value={budget}
            onChange={(e) => setBudget(Number(e.target.value))}
            className="w-full accent-metu-yellow cursor-pointer"
          />
          <div className="flex justify-between text-[10px] text-zinc-600 font-bold mt-1">
            <span>$0</span>
            <span className="text-metu-yellow">${budget}</span>
            <span>$1000+</span>
          </div>
        </div>

        <div className="relative">
          <span className="absolute left-3 top-1/2 -translate-y-1/2 text-zinc-500 text-[12px] font-bold">$</span>
          <input
            type="number"
            placeholder="Enter budget"
            value={budgetInput}
            onChange={(e) => {
              setBudgetInput(e.target.value);
              setBudget(Number(e.target.value));
            }}
            className="w-full bg-zinc-900 border border-white/5 rounded-lg pl-7 pr-3 py-2 text-[12px] text-white font-bold placeholder:text-zinc-700 focus:outline-none focus:border-metu-yellow/40 transition-colors"
          />
        </div>
      </div>

      {/* Reset */}
      <div className="mt-auto px-6 pb-6 pt-2">
        <button
          onClick={handleReset}
          className="w-full py-3 border border-white/5 rounded-lg text-zinc-600 text-[10px] font-black uppercase tracking-widest hover:border-red-500/20 hover:text-red-500 transition-all"
        >
          Reset Filters
        </button>
      </div>
    </aside>
  );
};

export default ProductPageSideNavbar;