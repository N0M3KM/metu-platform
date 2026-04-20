import { useState } from 'react';

export default function Inventory() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [selectedStore, setSelectedStore] = useState<any>(null);

  const stores = [
    { id: 'SID-90422', name: "Might's Store", desc: 'We sell nothing. Everything we not sell', rating: '4.9', type: 'Online Course', date: 'Oct 12, 2023', ownerId: 'OID-4421' },
    { id: 'SID-90425', name: '3DSpaceFromElon', desc: 'Digital Works 4 Life', rating: '4.7', type: 'Artworks', date: 'Nov 03, 2023', ownerId: 'OID-5510' },
  ];

  const handleEditClick = (store: any) => {
    setSelectedStore(store);
    setIsModalOpen(true);
  };

  return (
    <div className="p-10 text-white font-['Gotham',_sans-serif] selection:bg-primary selection:text-black">

      {/* 1. Header Section */}
      <div className="space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h2 className="text-4xl font-['Gotham'] font-black tracking-tight text-white uppercase italic">
              Store Directory
            </h2>
            <p className="text-zinc-500 mt-2 max-w-xl text-sm font-medium">
              Manage and monitor all curated storefronts across the global marketplace ecosystem.
            </p>
          </div>
          <div className="flex gap-3 font-['Gotham']">
            <button className="px-6 py-2.5 rounded-lg bg-[#1a1919] hover:bg-[#201f1f] text-white text-[12px] font-black uppercase tracking-widest transition-all border border-white/5 flex items-center gap-2">
              <span className="icon-[mdi--file-download-outline] text-lg" />
              Export Report
            </button>
            <button className="px-6 py-2.5 rounded-lg bg-gradient-to-br from-[#ffd16c] to-[#ecb200] text-black text-[12px] font-black uppercase tracking-widest shadow-lg shadow-primary/10 hover:scale-105 transition-all flex items-center gap-2">
              <span className="icon-[mdi--plus-circle] text-lg" />
              Create Store
            </button>
          </div>
        </div>

        {/* 2. Stats Overview */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-['Gotham']">
          {[
            { label: 'Total Stores', val: '1,284', sub: '+12% from last month', color: 'border-primary' },
            { label: 'Avg. Rating', val: '4.82', sub: '/ 5.0 Rating', stars: true },
            { label: 'Active Types', val: '18', sub: 'Fashion & Jewelry leading' },
            { label: 'Response Time', val: '14 min', sub: 'Optimal Range' },
          ].map((stat, i) => (
            <div key={i} className={`bg-zinc-900/80 p-6 rounded-xl border-l-4 ${stat.color || 'border-white/5'} border border-white/5`}>
              <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em]">{stat.label}</p>
              <p className="text-3xl font-black mt-2 italic">{stat.val}</p>
              {stat.stars ? (
                <div className="flex gap-0.5 mt-1 text-primary">
                  {[...Array(5)].map((_, i) => <span key={i} className="icon-[mdi--star] text-xs" />)}
                </div>
              ) : (
                <p className="text-primary text-[10px] mt-1 font-bold italic">{stat.sub}</p>
              )}
            </div>
          ))}
        </div>

        {/* 3. Filter Bar */}
        <div className="bg-zinc-900/80 p-4 rounded-xl flex items-center justify-between gap-6 font-['Gotham'] border border-white/5">
          <div className="flex items-center gap-2 overflow-x-auto pb-1" style={{ scrollbarWidth: 'none' }}>
            {['All Stores', 'Fashion', 'Art & Collectibles', 'Home Decor', 'Luxury Watches'].map((cat, i) => (
              <button key={cat} className={`whitespace-nowrap rounded-full px-5 py-2 text-[10px] font-black uppercase tracking-widest transition-all ${i === 0 ? 'bg-primary text-black' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}>
                {cat}
              </button>
            ))}
          </div>
          <div className="flex items-center gap-3 shrink-0">
            <label className="text-[10px] text-zinc-500 font-black uppercase tracking-widest">Sort by:</label>
            <select className="bg-zinc-800 text-[11px] font-bold border-none rounded-lg focus:ring-1 focus:ring-primary text-white py-2 px-4 outline-none">
              <option>Recently Created</option>
              <option>Highest Rating</option>
              <option>Volume</option>
            </select>
          </div>
        </div>

        {/* 4. Table */}
        <div className="bg-zinc-900/80 rounded-xl overflow-hidden shadow-2xl border border-white/5 font-['Gotham']">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-zinc-800/50 border-b border-white/5">
                  {['Identity & Assets', 'Store Details', 'Performance', 'Business Type', 'Created', 'Actions'].map((h) => (
                    <th key={h} className="px-6 py-5 text-[10px] font-black uppercase tracking-[0.2em] text-zinc-500">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {stores.map((row) => (
                  <tr key={row.id} className="hover:bg-white/[0.02] transition-colors group">
                    
                    {/* Identity */}
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-4">
                        <div className="w-14 h-14 rounded-lg bg-zinc-800 border border-white/10 overflow-hidden shrink-0">
                          <img src={`https://api.dicebear.com/7.x/initials/svg?seed=${row.name}`} alt="logo" className="w-full h-full object-cover" />
                        </div>
                        <div>
                          <p className="text-primary font-black text-[11px] italic">{row.id}</p>
                          <p className="text-zinc-500 text-[10px] font-bold uppercase mt-0.5 tracking-tighter">Owner: {row.ownerId}</p>
                        </div>
                      </div>
                    </td>

                    {/* Store Details */}
                    <td className="px-6 py-6 max-w-xs font-['Gotham']">
                      <p className="text-sm font-bold text-white truncate">{row.name}</p>
                      <p className="text-xs text-zinc-500 line-clamp-1 mt-1">{row.desc}</p>
                    </td>

                    {/* Performance */}
                    <td className="px-6 py-6">
                      <div className="flex items-center gap-3">
                        <div className="flex items-center gap-1">
                          <span className="text-sm font-black italic">{row.rating}</span>
                          <span className="icon-[mdi--star] text-[12px] text-primary" />
                        </div>
                        <div className="w-[1px] h-4 bg-white/10" />
                        <span className="text-[11px] font-bold text-zinc-400">8 min</span>
                      </div>
                    </td>

                    {/* Business Type */}
                    <td className="px-6 py-6">
                      <span className="px-3 py-1 bg-zinc-800 text-zinc-400 text-[9px] font-black rounded-full border border-white/5 uppercase tracking-widest">
                        {row.type}
                      </span>
                    </td>

                    {/* Created */}
                    <td className="px-6 py-6 text-zinc-500 text-[11px] font-bold italic">{row.date}</td>

                    {/* Actions */}
                    <td className="px-6 py-6 text-right">
                      <div className="flex items-center justify-end gap-2 opacity-40 group-hover:opacity-100 transition-opacity">
                        <button className="p-2 hover:bg-zinc-800 rounded-lg text-white hover:text-primary transition-all">
                          <span className="icon-[mdi--bar-chart] text-xl" />
                        </button>
                        <button
                          onClick={() => handleEditClick(row)}
                          className="p-2 hover:bg-zinc-800 rounded-lg text-white hover:text-primary transition-all"
                        >
                          <span className="icon-[mdi--square-edit-outline] text-xl" />
                        </button>
                        <button className="p-2 hover:bg-red-500/10 rounded-lg text-zinc-500 hover:text-red-500 transition-all">
                          <span className="icon-[mdi--delete-outline] text-xl" />
                        </button>
                      </div>
                    </td>

                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* 5. Bento Help Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pb-12">
          {[
            { title: 'Compliance Monitoring', icon: 'icon-[mdi--shield-check-outline]', text: 'Stores with a response time over 45 minutes for 3 consecutive days are automatically flagged.' },
            { title: 'Curated Badges', icon: 'icon-[mdi--verified-outline]', text: 'The "Top Curator" badge is awarded to stores with a 4.8+ rating and 50+ monthly sales.' },
          ].map((card, i) => (
            <div key={i} className="bg-zinc-900/80 p-6 rounded-2xl flex gap-6 items-start border border-white/5">
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/20">
                <span className={`${card.icon} text-primary text-2xl`} />
              </div>
              <div>
                <h4 className="text-lg font-['Gotham'] font-black text-white italic uppercase">{card.title}</h4>
                <p className="text-sm text-zinc-500 mt-2 leading-relaxed font-['Gotham']">{card.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* --- EDIT MODAL OVERLAY --- */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-in fade-in duration-200">
          
          <div className="bg-[#131313] w-full max-w-2xl rounded-2xl border border-white/10 shadow-2xl overflow-hidden font-['Gotham']">
            
            {/* Modal Header */}
            <div className="px-8 py-6 border-b border-white/5 flex justify-between items-center bg-zinc-900/50">
              <div>
                <h3 className="text-xl font-['Gotham'] font-black uppercase italic text-primary">Edit Store</h3>
                <p className="text-zinc-500 text-xs font-bold uppercase tracking-widest mt-1">
                  ID: {selectedStore?.id}
                </p>
              </div>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <span className="icon-[mdi--close] text-2xl" />
              </button>
            </div>

            {/* Modal Form Content */}
            <div className="p-8 space-y-6 max-h-[70vh] overflow-y-auto no-scrollbar">
              
              {/* Row 1: Store Name */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Store Name *</label>
                <input 
                  type="text" 
                  defaultValue={selectedStore?.name}
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all placeholder:text-zinc-700"
                />
              </div>

              {/* Row 2: Description */}
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Description</label>
                <textarea 
                  rows={3}
                  defaultValue={selectedStore?.desc}
                  className="w-full bg-zinc-900 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none focus:border-primary/50 transition-all resize-none"
                />
              </div>

              {/* Row 3: Double Columns */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Owner ID *</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      defaultValue={selectedStore?.ownerId}
                      className="w-full bg-zinc-900 border border-white/5 rounded-xl px-4 py-3 text-sm pr-12"
                    />
                    <button className="absolute right-2 top-1/2 -translate-y-1/2 bg-primary text-black text-[9px] font-black px-2 py-1 rounded-md uppercase">LOV</button>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Business Type</label>
                  <select className="w-full bg-zinc-900 border border-white/5 rounded-xl px-4 py-3 text-sm focus:outline-none appearance-none">
                    <option>{selectedStore?.type}</option>
                    <option>LIFESTYLE</option>
                    <option>HOME DECOR</option>
                    <option>LUXURY</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Rating & Date */}
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Current Rating</label>
                  <input type="text" disabled value={selectedStore?.rating} className="w-full bg-zinc-800/50 border border-white/5 rounded-xl px-4 py-3 text-sm text-zinc-500 cursor-not-allowed" />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Creation Date</label>
                  <input type="date" className="w-full bg-zinc-900 border border-white/5 rounded-xl px-4 py-3 text-sm invert opacity-80" />
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="px-8 py-6 bg-zinc-900/50 border-t border-white/5 flex justify-end gap-3">
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-6 py-2.5 rounded-lg text-zinc-400 text-[11px] font-black uppercase tracking-widest hover:text-white transition-colors"
              >
                Cancel
              </button>
              <button 
                onClick={() => setIsModalOpen(false)}
                className="px-8 py-2.5 rounded-lg bg-gradient-to-br from-primary to-[#ecb200] text-black text-[11px] font-black uppercase tracking-widest shadow-lg shadow-primary/20 hover:scale-105 active:scale-95 transition-all"
              >
                Save Changes
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
};