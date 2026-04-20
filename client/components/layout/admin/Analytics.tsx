import { 
  AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, 
  ResponsiveContainer, BarChart, Bar 
} from 'recharts';

// Mock Data for the week
const performanceData = [
  { name: 'Mar 08', revenue: 45000, volume: 120 },
  { name: 'Mar 09', revenue: 52000, volume: 145 },
  { name: 'Mar 10', revenue: 48000, volume: 130 },
  { name: 'Mar 11', revenue: 61000, volume: 180 },
  { name: 'Mar 12', revenue: 55000, volume: 160 },
  { name: 'Mar 13', revenue: 67000, volume: 210 },
  { name: 'Mar 14', revenue: 72000, volume: 195 },
];

const StatCard = ({ label, value, trend, icon }: { label: string; value: string; trend?: string; icon: string }) => (
  <div className="bg-zinc-900/80 rounded-xl p-6 border border-white/5 hover:border-primary/20 transition-colors">
    <div className="flex justify-between items-start mb-6">
      <div className="bg-primary/10 p-2 rounded-lg">
        <span className={`${icon} text-primary w-6 h-6`} />
      </div>
      {trend && <span className="text-xs font-bold text-zinc-500">{trend}</span>}
    </div>
    <p className="text-zinc-500 font-['Gotham'] text-[10px] uppercase tracking-widest mb-1">{label}</p>
    <h4 className="font-['Gotham'] text-3xl font-black text-white italic">{value}</h4>
  </div>
);

export default function Analytics() {
  return (
    <div className="p-10 text-white font-['Manrope'] bg-black min-h-screen">
      <header className="flex justify-between items-end mb-12">
        <div>
          <h2 className="font-['Gotham'] text-4xl font-black uppercase italic tracking-tight">Platform Intelligence</h2>
          <p className="text-zinc-500 mt-2 text-sm">Aggregated real-time marketplace performance metrics.</p>
        </div>
        <div className="flex gap-4">
          <div className="bg-zinc-900 px-4 py-2.5 rounded-xl flex items-center gap-3 border border-white/5">
            <span className="icon-[mdi--calendar-month] text-primary w-4 h-4" />
            <span className="text-xs font-bold uppercase tracking-wider">March 1 - March 14, 2026</span>
          </div>
          <button className="bg-zinc-900 text-white px-6 py-2.5 rounded-xl text-[11px] font-black uppercase tracking-widest border border-white/10 hover:bg-zinc-800 transition-all">
            Export Report
          </button>
        </div>
      </header>

      {/* Hero Stats Section */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
        <div className="md:col-span-2 bg-zinc-900/80 rounded-2xl p-8 relative overflow-hidden group border border-white/5 shadow-2xl">
          <div className="relative z-10">
            <p className="text-zinc-500 text-[11px] font-black uppercase tracking-[0.2em] mb-4">Total Platform Revenue</p>
            <h3 className="font-['Gotham'] text-5xl font-black text-primary mb-2 italic">$4,289,550.00</h3>
            <div className="flex items-center gap-2 text-primary/80">
              <span className="icon-[mdi--trending-up] w-4 h-4" />
              <span className="text-xs font-bold uppercase tracking-tighter">+22.4% vs last month</span>
            </div>
          </div>
          <span className="icon-[mdi--cash-multiple] absolute right-8 top-8 text-7xl text-primary/5 group-hover:text-primary/10 transition-all" />
          <div className="absolute -right-10 -bottom-10 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
        </div>

        <StatCard label="New Collectors" value="18,542" trend="+1,204 today" icon="icon-[mdi--account-plus]" />
        <StatCard label="Verified Curators" value="648" trend="42 pending" icon="icon-[mdi--storefront-outline]" />
      </div>

      {/* --- NEW: PERFORMANCE GRAPH SECTION --- */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-12">
        <div className="lg:col-span-2 bg-zinc-900/50 rounded-2xl p-8 border border-white/5 shadow-xl">
          <div className="flex justify-between items-center mb-8">
            <div>
              <h3 className="font-['Gotham'] text-lg font-black uppercase italic tracking-wider">Revenue Stream</h3>
              <p className="text-xs text-zinc-500 font-bold uppercase tracking-tighter mt-1">Daily aggregated volume (USD)</p>
            </div>
            <div className="flex gap-2">
              <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-zinc-800/50 border border-white/5">
                <div className="w-2 h-2 rounded-full bg-primary" />
                <span className="text-[10px] font-black uppercase text-zinc-400">Revenue</span>
              </div>
            </div>
          </div>

          <div className="h-[300px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={performanceData}>
                <defs>
                  <linearGradient id="colorRevenue" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#ffd16c" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#ffd16c" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#27272a" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 10, fontWeight: 'bold' }} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{ fill: '#71717a', fontSize: 10, fontWeight: 'bold' }} 
                  tickFormatter={(val) => `$${val/1000}k`}
                />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
                  itemStyle={{ color: '#ffd16c', fontSize: '12px', fontWeight: 'bold' }}
                />
                <Area 
                  type="monotone" 
                  dataKey="revenue" 
                  stroke="#ffd16c" 
                  strokeWidth={3}
                  fillOpacity={1} 
                  fill="url(#colorRevenue)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Small Bar Graph for Volume */}
        <div className="bg-zinc-900/50 rounded-2xl p-8 border border-white/5 shadow-xl">
           <h3 className="font-['Gotham'] text-lg font-black uppercase italic tracking-wider mb-2">Sales Volume</h3>
           <p className="text-xs text-zinc-500 font-bold uppercase tracking-tighter mb-8">Units per day</p>
           
           <div className="h-[250px] w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <XAxis dataKey="name" hide />
                <Tooltip 
                  cursor={{fill: '#27272a'}}
                  contentStyle={{ backgroundColor: '#18181b', border: '1px solid #3f3f46', borderRadius: '12px' }}
                />
                <Bar 
                  dataKey="volume" 
                  fill="#ffd16c" 
                  radius={[4, 4, 0, 0]} 
                  barSize={20}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>
          <div className="mt-4 pt-4 border-t border-white/5 flex justify-between items-center">
            <span className="text-[10px] font-black uppercase text-zinc-500">Weekly Average</span>
            <span className="text-sm font-black text-white italic">162 Units</span>
          </div>
        </div>
      </div>

      {/* Moderation Queue & Leaderboard */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <section className="lg:col-span-2 space-y-6">
          <div className="flex justify-between items-center">
            <h3 className="font-headline text-xl font-bold">Store Moderation Queue</h3>
            <button className="text-primary text-sm font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-3">
            {[
              { name: 'Ethereal Fragments', time: '2h ago', cat: 'Generative Art' },
              { name: 'Onyx Collective', time: '5h ago', cat: 'Photography' },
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
                  <button className="px-4 py-2 rounded-lg bg-primary text-black text-xs font-bold">Approve</button>
                </div>
              </div>
            ))}
          </div>
        </section>

        <aside className="bg-zinc-900 rounded-xl p-6 border border-white/5">
          <h3 className="font-headline text-xl font-bold mb-6">Top Performers</h3>
          <div className="space-y-6">
            {['The Vault', 'Genesis Lab', 'Midnight Sun'].map((store, i) => (
              <div key={store} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="font-headline text-lg font-black text-zinc-800">0{i + 1}</span>
                  <p className="font-bold text-sm">{store}</p>
                </div>
                <span className="text-sm font-bold text-primary">${120 - i * 20}k</span>
              </div>
            ))}
          </div>
          <button className="w-full mt-8 py-3 bg-zinc-800 border border-white/10 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-zinc-700">
            View Leaderboard
          </button>
        </aside>
      </div>
    </div>
  );
}