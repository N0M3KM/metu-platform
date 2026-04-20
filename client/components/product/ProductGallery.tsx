export const ProductGallery = () => (
  <div className="grid grid-cols-4 gap-4 aspect-square">
    <div className="col-span-4 row-span-3 rounded-2xl overflow-hidden bg-zinc-900 border border-white/5 group cursor-zoom-in relative">
      <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
      <div className="w-full h-full bg-zinc-800 transition-transform duration-700 group-hover:scale-105" />
    </div>
    {[1, 2, 3].map((i) => (
      <div key={i} className="col-span-1 rounded-xl overflow-hidden bg-zinc-900 border border-white/5 hover:border-amber-400/50 transition-colors cursor-pointer">
        <div className="w-full h-full bg-zinc-800" />
      </div>
    ))}
    <div className="col-span-1 rounded-xl bg-zinc-900 border border-white/5 flex items-center justify-center font-headline font-bold text-amber-400 text-lg">
      +8
    </div>
  </div>
);