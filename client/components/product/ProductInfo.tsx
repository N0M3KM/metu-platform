export const ProductInfo = () => (
  <div className="flex flex-col gap-8">
    <div>
      <div className="flex items-center gap-2 mb-4">
        <span className="bg-amber-400/10 text-amber-400 text-[10px] font-black uppercase tracking-widest px-2 py-1 rounded">Exclusive</span>
        <div className="flex gap-0.5 text-amber-400">
          <span className="icon-[mdi:star] w-3 h-3" />
          <span className="icon-[mdi:star] w-3 h-3" />
          <span className="icon-[mdi:star] w-3 h-3" />
          <span className="icon-[mdi:star] w-3 h-3" />
          <span className="icon-[mdi:star-half-full] w-3 h-3" />
        </div>
      </div>
      
      <h1 className="text-5xl font-headline font-black tracking-tighter leading-[0.9] mb-6">
        The Obsidian <br/>Throne <span className="text-amber-400">v.2</span>
      </h1>

      <div className="flex items-center gap-4 py-4 border-y border-white/5">
        <div className="w-10 h-10 rounded-full bg-amber-400/20 border border-amber-400/20" />
        <div className="flex-1">
          <p className="text-[10px] text-zinc-500 uppercase font-black">Created by</p>
          <p className="text-sm font-bold flex items-center gap-1">
            Velasquez Digital <span className="icon-[mdi:check-decagram] text-amber-400 w-4 h-4" />
          </p>
        </div>
        <button className="text-[10px] font-black text-amber-400 hover:underline uppercase">Follow</button>
      </div>
    </div>

    <div className="bg-zinc-900 p-8 rounded-2xl border border-white/5 shadow-2xl relative overflow-hidden">
      <div className="absolute -top-10 -right-10 w-32 h-32 bg-amber-400/10 blur-[50px] rounded-full" />
      
      <div className="flex items-end justify-between mb-8">
        <div>
          <p className="text-[10px] uppercase font-black text-zinc-500 mb-2">Commercial License</p>
          <div className="flex items-center gap-3">
            <span className="text-4xl font-headline font-black">$189.00</span>
            <span className="text-zinc-600 line-through text-lg font-bold">$245</span>
          </div>
        </div>
        <div className="text-right">
          <p className="text-[10px] text-amber-400 font-black uppercase mb-1">Ends In</p>
          <p className="font-mono font-bold text-sm">02:45:12</p>
        </div>
      </div>

      <div className="space-y-3">
        <button className="w-full py-4 rounded-xl bg-amber-400 text-black font-headline font-black text-lg transition-transform active:scale-95">
          Buy Now
        </button>
        <button className="w-full py-4 rounded-xl border border-white/10 hover:bg-white/5 text-white font-headline font-bold transition-all flex items-center justify-center gap-2">
          <span className="icon-[mdi:cart-plus] w-5 h-5" /> Add to Cart
        </button>
      </div>
    </div>
  </div>
);