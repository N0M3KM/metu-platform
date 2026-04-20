"use client";

import { Icon } from '@iconify/react';

const StatCard = ({ label, value, trend, icon }: { label: string; value: string; trend?: string; icon: string }) => (
  <div className="bg-zinc-900/80 rounded-xl p-6 border border-white/5 hover:border-metu-yellow/20 transition-colors">
    <div className="flex justify-between items-start mb-6">
      <div className="bg-metu-yellow/10 p-2 rounded-lg">
        {/* 2. Use Icon Component */}
        <Icon icon={icon} className="text-metu-yellow w-6 h-6" />
      </div>
      {trend && <span className="text-xs font-bold text-zinc-500">{trend}</span>}
    </div>
    <p className="text-zinc-500 font-gotham text-xs uppercase tracking-widest mb-1">{label}</p>
    <h4 className="font-headline text-3xl font-bold text-white">{value}</h4>
  </div>
);

export default function AdminDashboardPage() {
  console.log('hjlgbabdhkasdjkasihdoihwd')
  return (
    <div className="min-h-screen bg-black text-white font-gotham">
      <main className="ml-64 p-10">
        <header className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-headline text-4xl font-extrabold tracking-tighter">Platform Intelligence</h2>
            <p className="text-zinc-500 mt-2">Aggregated real-time marketplace performance metrics.</p>
          </div>
          <div className="flex gap-4">
            <div className="bg-zinc-900 px-4 py-2 rounded-lg flex items-center gap-3 border border-white/5">
              <Icon icon="mdi:calendar-month" className="text-metu-yellow w-4 h-4" />
              <span className="text-sm font-medium">Oct 24 - Oct 31, 2026</span>
            </div>
            <button className="bg-metu-yellow text-black px-4 py-2 rounded-lg text-sm font-bold border border-white/10 hover:bg-zinc-700 hover:text-metu-yellow transition-colors">
              Export Report
            </button>
          </div>
        </header>

        {/* Hero Analytics Section */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-12">
          <div className="md:col-span-2 bg-zinc-900 rounded-xl p-8 relative overflow-hidden group border border-white/5">
            <div className="relative z-10">
              <p className="text-zinc-500 text-sm uppercase tracking-widest mb-4">Total Platform Revenue</p>
              <h3 className="font-headline text-5xl font-extrabold text-metu-yellow mb-2">$4,289,550.00</h3>
              <div className="flex items-center gap-2 text-yellow-200/80">
                <Icon icon="mdi:trending-up" className="w-4 h-4" />
                <span className="text-sm font-bold">+22.4% vs last month</span>
              </div>
            </div>
            {/* Background Icon */}
            <Icon icon="mdi:cash-multiple" className="absolute right-8 top-8 text-6xl text-metu-yellow/10 group-hover:text-metu-yellow/20 transition-all" />
            <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-metu-yellow/5 rounded-full blur-3xl" />
          </div>

          <StatCard label="New Collectors" value="18,542" trend="+1,204 today" icon="mdi:account-plus" />
          <StatCard label="Verified Curators" value="648" trend="42 pending" icon="mdi:storefront-outline" />
        </div>

        {/* Moderation Queue & Leaderboard */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <section className="lg:col-span-2 space-y-6">
            <div className="flex justify-between items-center">
              <h3 className="font-headline text-xl font-bold">Store Moderation Queue</h3>
              <button className="text-metu-yellow text-sm font-bold hover:underline">View All</button>
            </div>
            
            <div className="space-y-3">
              {[
                { name: 'Ethereal Fragments', time: '2h ago', cat: 'Generative Art' },
                { name: 'Onyx Collective', time: '5h ago', cat: 'Photography' }
              ].map((item) => (
                <div key={item.name} className="bg-zinc-900/50 p-4 rounded-xl border border-white/5 flex items-center justify-between group hover:bg-zinc-900 transition-colors">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-zinc-800" />
                    <div>
                      <h5 className="font-bold">{item.name}</h5>
                      <p className="text-xs text-zinc-500">Applied: {item.time} • {item.cat}</p>
                    </div>
                  </div>
                  <div className="flex gap-2">
                    <button className="px-4 py-2 rounded-lg bg-zinc-800 text-xs font-bold hover:bg-zinc-700">Review</button>
                    <button className="px-4 py-2 rounded-lg bg-metu-yellow text-black text-xs font-bold">Approve</button>
                  </div>
                </div>
              ))}
            </div>
          </section>

          <aside className="bg-zinc-900 rounded-xl p-6 border border-white/5">
            <h3 className="font-headline text-xl font-bold mb-6 text-white">Top Performers</h3>
            <div className="space-y-6">
              {['The Vault', 'Genesis Lab', 'Midnight Sun'].map((store, i) => (
                <div key={store} className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-headline text-lg font-black text-zinc-800">0{i+1}</span>
                    <p className="font-bold text-sm text-zinc-300">{store}</p>
                  </div>
                  <span className="text-sm font-bold text-metu-yellow">${120 - (i*20)}k</span>
                </div>
              ))}
            </div>
            <button className="w-full mt-8 py-3 bg-zinc-800 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-zinc-700 transition-colors">
              View Leaderboard
            </button>
          </aside>
        </div>
      </main>
    </div>
  );
}