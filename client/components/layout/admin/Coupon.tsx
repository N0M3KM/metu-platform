import { useState } from 'react';

interface Coupon {
  id: string;
  storeId: string | null;
  storeName: string | null;
  isPlatformWide: boolean;
  code: string;
  discount: string;
  discountType: 'Percentage' | 'Fixed';
  usageCount: number;
  usageLimit: number | null;
  expiry: string;
  expiryNote: string;
  expiryNoteColor: string;
  created: string;
}

const coupons: Coupon[] = [
  {
    id: 'CP-9921-X',
    storeId: null,
    storeName: null,
    isPlatformWide: true,
    code: 'ONYXGOLD25',
    discount: '25%',
    discountType: 'Percentage',
    usageCount: 750,
    usageLimit: 1000,
    expiry: 'Oct 24, 2024',
    expiryNote: 'In 12 days',
    expiryNoteColor: 'text-red-500',
    created: 'Sep 12, 2024',
  },
  {
    id: 'CP-8840-L',
    storeId: 'STR_MARS_01',
    storeName: 'STR_MARS_01',
    isPlatformWide: false,
    code: 'MARS50OFF',
    discount: '$50.00',
    discountType: 'Fixed',
    usageCount: 12,
    usageLimit: 50,
    expiry: 'Dec 31, 2024',
    expiryNote: 'Standard',
    expiryNoteColor: 'text-zinc-500',
    created: 'Oct 01, 2024',
  },
  {
    id: 'CP-4102-M',
    storeId: null,
    storeName: null,
    isPlatformWide: true,
    code: 'WELCOME2025',
    discount: '15%',
    discountType: 'Percentage',
    usageCount: 0,
    usageLimit: null,
    expiry: 'Jan 01, 2025',
    expiryNote: 'Coming soon',
    expiryNoteColor: 'text-primary',
    created: 'Oct 10, 2024',
  },
  {
    id: 'CP-1055-Z',
    storeId: 'VINTAGE_LUXE',
    storeName: 'VINTAGE_LUXE',
    isPlatformWide: false,
    code: 'LUXE100',
    discount: '$100.00',
    discountType: 'Fixed',
    usageCount: 50,
    usageLimit: 50,
    expiry: 'Oct 01, 2024',
    expiryNote: 'Depleted',
    expiryNoteColor: 'text-red-500',
    created: 'Aug 20, 2024',
  },
];

const UsageBar = ({ count, limit }: { count: number; limit: number | null }) => {
  if (!limit) {
    return (
      <div className="flex items-center gap-2">
        <span className="icon-[mdi--all-inclusive] text-sm text-zinc-500" />
        <span className="text-xs font-bold text-white">Unlimited</span>
      </div>
    );
  }

  const pct = Math.round((count / limit) * 100);
  const isDepleted = pct >= 100;
  const isHigh = pct >= 70;

  return (
    <div className="w-full max-w-[100px]">
      <div className="flex justify-between text-[10px] font-bold mb-1">
        <span className={isDepleted ? 'text-red-500' : 'text-white'}>{count}/{limit}</span>
        <span className={isDepleted ? 'text-red-500' : isHigh ? 'text-primary' : 'text-zinc-500'}>{pct}%</span>
      </div>
      <div className="h-1 w-full bg-zinc-800 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full ${isDepleted ? 'bg-red-500' : 'bg-primary'}`}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
};

export default function Coupons() {
  const [activeStatus, setActiveStatus] = useState<'Active' | 'Expired' | 'Scheduled'>('Active');
  
  // Modal States
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [isPlatformWide, setIsPlatformWide] = useState(true);
  const [discountType, setDiscountType] = useState<'Percentage' | 'Fixed'>('Percentage');

  return (
    <div className="p-8 text-white font-body">

      {/* Header */}
      <div className="mb-10 flex justify-between items-end">
        <div>
          <h3 className="text-4xl font-black font-['Gotham'] italic uppercase tracking-tight mb-2">Manage Coupons</h3>
          <p className="text-zinc-500 max-w-lg text-sm font-medium">Create, monitor, and optimize your promotional campaigns across the entire platform ecosystem.</p>
        </div>
        <button 
          onClick={() => setIsCreateModalOpen(true)}
          className="bg-gradient-to-br from-[#ffd16c] to-[#ecb200] text-black font-black py-4 px-8 rounded-xl shadow-lg shadow-primary/10 flex items-center gap-3 hover:scale-[1.05] active:scale-95 transition-all uppercase text-[12px] tracking-widest"
        >
          <span className="icon-[mdi--plus-circle] text-xl" />
          Create New Coupon
        </button>
      </div>

      {/* Filter Grid */}
      <div className="grid grid-cols-12 gap-4 mb-8">
        <div className="col-span-8 bg-zinc-900/80 p-6 rounded-2xl flex items-center gap-6 border border-white/5">
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">Type</label>
            <select className="bg-zinc-800 border-none text-white rounded-xl py-3 px-4 text-sm focus:ring-1 focus:ring-primary outline-none cursor-pointer">
              <option>All Discount Types</option>
              <option>Percentage (%)</option>
              <option>Fixed Amount ($)</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5 flex-1">
            <label className="text-[10px] uppercase tracking-widest text-zinc-500 font-bold ml-1">Status</label>
            <div className="flex bg-zinc-800 p-1 rounded-xl">
              {(['Active', 'Expired', 'Scheduled'] as const).map((s) => (
                <button
                  key={s}
                  onClick={() => setActiveStatus(s)}
                  className={`flex-1 py-2 px-4 rounded-lg text-xs font-bold transition-all ${
                    activeStatus === s ? 'bg-primary text-black' : 'text-zinc-500 hover:text-white'
                  }`}
                >
                  {s}
                </button>
              ))}
            </div>
          </div>
          <div className="flex flex-col gap-1.5">
            <label className="opacity-0 text-[10px]">Action</label>
            <button className="bg-zinc-800 p-3 rounded-xl text-primary hover:bg-zinc-700 transition-colors">
              <span className="icon-[mdi--filter-outline] text-xl" />
            </button>
          </div>
        </div>

        <div className="col-span-4 bg-zinc-900/80 p-6 rounded-2xl flex justify-between items-center border border-white/5">
          <div>
            <p className="text-zinc-500 text-xs font-bold uppercase tracking-wider mb-1">Active Coupons</p>
            <h4 className="text-3xl font-black font-headline text-white">128</h4>
          </div>
          <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
            <span className="icon-[mdi--lightning-bolt] text-primary text-2xl" />
          </div>
        </div>
      </div>

      {/* Table */}
      <div className="bg-zinc-900/80 rounded-3xl overflow-hidden border border-white/5 shadow-2xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5">
                {['Coupon ID', 'Store ID', 'Code', 'Discount', 'Usage Limit', 'Expiry', 'Created', 'Actions'].map((h, i) => (
                  <th
                    key={h}
                    className={`px-6 py-5 text-[10px] uppercase tracking-widest font-black text-zinc-500 ${i === 3 ? 'text-center' : i === 7 ? 'text-right pr-10' : ''}`}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {coupons.map((c) => (
                <tr key={c.id} className="group hover:bg-white/[0.02] transition-colors">
                  <td className="px-6 py-5">
                    <span className="text-xs font-mono font-bold text-zinc-500">{c.id}</span>
                  </td>
                  <td className="px-6 py-5">
                    {c.isPlatformWide ? (
                      <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-[10px] font-bold uppercase tracking-wider border border-primary/20">
                        Platform Wide
                      </span>
                    ) : (
                      <div className="flex items-center gap-2">
                        <div className="w-6 h-6 rounded bg-zinc-800 flex items-center justify-center">
                          <span className="icon-[mdi--store-outline] text-xs text-zinc-400" />
                        </div>
                        <span className="text-xs font-bold text-white">{c.storeName}</span>
                      </div>
                    )}
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-sm font-black font-headline text-white tracking-wider">{c.code}</span>
                  </td>
                  <td className="px-6 py-5 text-center">
                    <div className="inline-flex flex-col items-center">
                      <span className="text-lg font-black text-primary">{c.discount}</span>
                      <span className="text-[9px] uppercase font-bold text-zinc-500">{c.discountType}</span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <UsageBar count={c.usageCount} limit={c.usageLimit} />
                  </td>
                  <td className="px-6 py-5">
                    <div className="flex flex-col">
                      <span className={`text-xs font-bold ${c.expiryNote === 'Depleted' ? 'text-zinc-500 line-through' : 'text-white'}`}>
                        {c.expiry}
                      </span>
                      <span className={`text-[10px] font-bold ${c.expiryNoteColor} ${c.expiryNote === 'Depleted' ? 'uppercase tracking-tighter font-black' : ''}`}>
                        {c.expiryNote}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-5">
                    <span className="text-xs text-zinc-500">{c.created}</span>
                  </td>
                  <td className="px-6 py-5 text-right pr-10">
                    <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-white transition-all" title="View Analytics">
                        <span className="icon-[mdi--bar-chart] text-xl" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-zinc-800 text-zinc-500 hover:text-primary transition-all" title="Edit">
                        <span className="icon-[mdi--square-edit-outline] text-xl" />
                      </button>
                      <button className="p-2 rounded-lg hover:bg-red-500/10 text-red-500/50 hover:text-red-500 transition-all" title="Delete">
                        <span className="icon-[mdi--delete-outline] text-xl" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <div className="px-6 py-6 border-t border-white/5 flex justify-between items-center bg-zinc-900/50">
          <span className="text-xs font-bold text-zinc-500">
            Showing <span className="text-white">1 - 4</span> of <span className="text-white">128</span> coupons
          </span>
          <div className="flex items-center gap-1">
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-800 text-zinc-500 hover:text-white transition-all border border-white/5">
              <span className="icon-[mdi--chevron-left] text-xl" />
            </button>
            {[1, 2, 3].map((p) => (
              <button key={p} className={`w-10 h-10 flex items-center justify-center rounded-xl font-black text-sm transition-all ${p === 1 ? 'bg-primary text-black' : 'bg-zinc-800 text-zinc-500 hover:text-white'}`}>
                {p}
              </button>
            ))}
            <span className="px-2 text-zinc-500">...</span>
            <button className="w-10 h-10 flex items-center justify-center rounded-xl bg-zinc-800 text-zinc-500 hover:text-white transition-all border border-white/5">
              <span className="icon-[mdi--chevron-right] text-xl" />
            </button>
          </div>
        </div>
      </div>

      {/* --- CREATE COUPON MODAL --- */}
      {isCreateModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
          
          <div className="bg-[#0f0f0f] w-full max-w-2xl rounded-3xl border border-white/10 shadow-2xl overflow-hidden">
            
            {/* Modal Header */}
            <div className="px-10 py-8 border-b border-white/5 flex justify-between items-center bg-zinc-900/30">
              <div>
                <h3 className="text-2xl font-['Gotham'] font-black uppercase text-primary">Add Admin Coupon</h3>
                <p className="text-zinc-500 text-[10px] font-black uppercase tracking-[0.2em] mt-1">
                  You are too powerful that you can discount anything.
                </p>
              </div>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="w-10 h-10 flex items-center justify-center rounded-full bg-zinc-900 text-zinc-500 hover:text-white transition-colors border border-white/5"
              >
                <span className="icon-[mdi--close] text-xl" />
              </button>
            </div>

            {/* Modal Form */}
            <div className="p-10 space-y-8 max-h-[70vh] overflow-y-auto no-scrollbar font-['Gotham']">
              
              {/* Row 1: Coupon Code */}
              <div className="space-y-2 group">
                <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1 group-focus-within:text-primary transition-colors">Coupon Code *</label>
                <input 
                  type="text" 
                  placeholder="e.g. SUMMER2026"
                  className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-4 text-sm font-bold tracking-widest text-white uppercase placeholder:text-zinc-700 focus:outline-none focus:border-primary/50 focus:ring-1 focus:ring-primary/50 transition-all shadow-inner"
                />
              </div>

              {/* Row 2: Target Audience Toggle */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Distribution Scope</label>
                  <div className="flex bg-zinc-900 p-1.5 rounded-2xl border border-white/5">
                    <button 
                      onClick={() => setIsPlatformWide(true)}
                      className={`flex-1 py-3 px-4 rounded-xl text-[11px] font-black uppercase tracking-tighter transition-all ${isPlatformWide ? 'bg-primary text-black' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      Platform
                    </button>
                    <button 
                      onClick={() => setIsPlatformWide(false)}
                      className={`flex-1 py-3 px-4 rounded-xl text-[11px] font-black uppercase tracking-tighter transition-all ${!isPlatformWide ? 'bg-primary text-black' : 'text-zinc-500 hover:text-zinc-300'}`}
                    >
                      Store Only
                    </button>
                  </div>
                </div>

                {/* Store Selection (Only shows if not platform wide) */}
                <div className={`space-y-2 transition-all duration-300 ${isPlatformWide ? 'opacity-30 pointer-events-none grayscale' : 'opacity-100'}`}>
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Target Store ID</label>
                  <div className="relative">
                    <input 
                      type="text" 
                      placeholder="Search store..."
                      className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-3 text-sm focus:outline-none"
                    />
                    <button className="absolute right-3 top-1/2 -translate-y-1/2 bg-zinc-800 text-primary text-[9px] font-black px-2 py-1.5 rounded-lg uppercase border border-white/5">LOV</button>
                  </div>
                </div>
              </div>

              {/* Row 3: Discount Logic */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Discount Value</label>
                  <div className="relative flex items-center">
                    <span className="absolute left-5 text-zinc-500 font-bold">{discountType === 'Percentage' ? '%' : '$'}</span>
                    <input 
                      type="number" 
                      placeholder="0.00"
                      className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl pl-10 pr-5 py-3 text-sm font-bold focus:outline-none"
                    />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Type</label>
                  <select 
                    value={discountType}
                    onChange={(e) => setDiscountType(e.target.value as any)}
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-3 text-sm font-bold focus:outline-none appearance-none cursor-pointer"
                  >
                    <option value="Percentage">Percentage (%)</option>
                    <option value="Fixed">Fixed Amount ($)</option>
                  </select>
                </div>
              </div>

              {/* Row 4: Usage & Expiry */}
              <div className="grid grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Usage Limit</label>
                  <div className="flex items-center gap-3">
                    <input 
                      type="number" 
                      placeholder="Leave blank for ∞"
                      className="flex-1 bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-3 text-sm focus:outline-none"
                    />
                    <div className="w-10 h-10 rounded-xl bg-zinc-900 flex items-center justify-center border border-white/5 text-zinc-600">
                      <span className="icon-[mdi--all-inclusive] text-xl" />
                    </div>
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-zinc-500 ml-1">Expiry Date</label>
                  <input 
                    type="date" 
                    className="w-full bg-zinc-900/50 border border-white/10 rounded-2xl px-5 py-3 text-sm text-white focus:outline-none invert opacity-70"
                  />
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="px-10 py-8 bg-zinc-900/30 border-t border-white/5 flex justify-end items-center gap-6">
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="text-[11px] font-black uppercase tracking-[0.2em] text-zinc-500 hover:text-white transition-colors"
              >
                Discard Draft
              </button>
              <button 
                onClick={() => setIsCreateModalOpen(false)}
                className="bg-primary text-black font-black py-3.5 px-10 rounded-2xl shadow-xl shadow-primary/20 hover:scale-[1.03] active:scale-95 transition-all text-[11px] uppercase tracking-widest"
              >
                Activate Coupon
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}