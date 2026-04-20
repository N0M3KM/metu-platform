import BorderGradientAnimation from "../GradientBorder";

interface InventoryCardProps {
  image?: string;
  category: string;
  title: string;
  author: string;
  price: string;
  stock: number;
  sales: string;
  rating: string;
  isDiscounted?: boolean;
  lowStock?: boolean;
}

export const InventoryCard = ({ 
  image, category, title, author, price, stock, sales, rating, isDiscounted, lowStock 
}: InventoryCardProps) => (
  <div className="bg-zinc-900 rounded-xl overflow-hidden group border border-white/5 hover:border-primary/20 transition-all shadow-xl font-['Gotham']">
    <div className="h-44 overflow-hidden relative bg-zinc-800">
      <div className="w-full h-full group-hover:scale-105 transition-transform duration-700 bg-zinc-800 flex items-center justify-center">
        {image ? <img src={image} className="w-full h-full object-cover" /> : <span className="icon-[mdi--image-outline] text-3xl text-zinc-700" />}
      </div>
      
      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
        <BorderGradientAnimation
            color= '#00ddff'
            borderRadius={8}
        >
            <button className="flex px-4 py-2 items-center bg-white text-black text-[10px] font-black uppercase rounded-lg shadow-lg active:scale-95 transition-transform">
                <span className="icon-[mdi--pencil-outline] w-3.5 h-3.5" />
                <span>Edit</span>
            </button>
        </BorderGradientAnimation>
      </div>

      {isDiscounted && (
        <div className="absolute top-3 left-3">
          <span className="bg-discount-label text-white px-2 py-2 text-[8px] font-black uppercase rounded shadow-lg italic">DISCOUNT</span>
        </div>
      )}
    </div>

    <div className="p-4">
      {/* INFO SECTION */}
      <div className="pb-3 border-b border-white/5">
        <p className="text-[9px] text-primary font-bold uppercase tracking-[0.15em] mb-1">{category}</p>
        <h3 className="text-white font-bold text-[14px] mb-0.5 truncate tracking-tight">{title}</h3>
        <div className="flex items-center gap-1.5">
           <span className="text-[10px] text-zinc-500 font-medium">by <span className="text-zinc-400">{author}</span></span>
           <span className="icon-[mdi--check-decagram] text-blue-400 text-[10px]" />
        </div>
      </div>

      {/* STATS & PRICE SECTION */}
      <div className="pt-3 flex items-center justify-between">
        <div className="flex flex-col">
          <div className="flex items-center gap-2 mb-1">
             <div className="flex items-center gap-0.5">
                <span className="icon-[mdi--star] text-amber-400 text-[10px]" />
                <span className="text-[10px] font-bold text-white">{rating}</span>
             </div>
             <span className="text-[10px] font-bold text-zinc-500">{sales} sold</span>
          </div>
          <span className="text-[16px] font-black text-white tracking-tighter italic">{price} <span className="text-[8px] not-italic text-zinc-600 uppercase">USD</span></span>
        </div>

        <div className={`px-2 py-1 rounded-md border flex flex-col items-center ${lowStock ? 'bg-red-500/5 border-red-500/20' : 'bg-black border-white/5'}`}>
          <span className={`text-[8px] font-bold uppercase ${lowStock ? 'text-red-500' : 'text-zinc-600'}`}>
            {lowStock ? 'Low Stock' : 'Stock'}
          </span>
          <span className="text-[12px] font-black text-white leading-none">{stock}</span>
        </div>
      </div>
    </div>
  </div>
);

export default InventoryCard;