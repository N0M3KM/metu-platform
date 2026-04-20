import React from 'react';

interface ProductCardProps {
  image: string;
  category: string;
  title: string;
  author: string;
  price: string;
  originalPrice?: string;
  discount?: string;
  sales: string;
  rating: string;
  currency?: string;
}

const ProductCard: React.FC<ProductCardProps> = ({
  image, category, title, author, price, originalPrice, discount, sales, rating, currency = "USD"
}) => {
  return (
    <div className="flex flex-col w-full bg-[#1a1a1a] rounded-xl overflow-hidden group hover:ring-2 hover:ring-primary/50 transition-all duration-300 shadow-2xl border border-white/5 font-['Gotham',_sans-serif]">
      
      {/* Image - shorter aspect ratio */}
      <div className="relative w-full aspect-[4/3] overflow-hidden bg-zinc-800">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent" />
        
        <div className="absolute left-3 top-3 px-2.5 py-1 bg-black/80 border border-primary/40 backdrop-blur-xl rounded-md">
          <span className="font-bold text-[9px] tracking-[0.15em] uppercase text-primary italic">
            {category}
          </span>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col p-4 gap-3">
        
        {/* Title & Author */}
        <div className="flex flex-col gap-2 pb-3 border-b border-white/10">
          <div className="flex items-start gap-2">
            <div className="w-1 h-5 bg-primary rounded-full shadow-[0_0_8px_rgba(255,209,108,0.6)] shrink-0 mt-0.5" />
            <h3 className="font-black text-[13px] text-white leading-tight uppercase tracking-tight line-clamp-2">
              {title}
            </h3>
          </div>
          
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 rounded-full bg-zinc-700 border border-white/20 overflow-hidden shrink-0">
              <img src="/author-placeholder.png" alt={author} className="w-full h-full object-cover" />
            </div>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] font-bold text-zinc-200">{author}</span>
              <span className="icon-[mdi--check-decagram] text-blue-400 text-[11px]" />
              <span className="text-[9px] font-black text-blue-400/80 uppercase tracking-widest">· {currency}</span>
            </div>
          </div>
        </div>

        {/* Price & Stats */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-col gap-1">
            <div className="flex items-center gap-2">
              <span className="font-black text-[18px] text-white tracking-tighter italic">
                {price} <span className="text-[10px] not-italic text-zinc-500 font-bold uppercase">USD</span>
              </span>
              {discount && (
                <span className="bg-red-600 px-1.5 py-0.5 text-[9px] font-black text-white rounded shadow-lg shadow-red-900/20">
                  -{discount}%
                </span>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              {originalPrice && (
                <span className="text-[11px] text-zinc-600 font-bold line-through">
                  ${originalPrice}
                </span>
              )}
              <div className="flex items-center gap-2 bg-white/5 px-2 py-0.5 rounded-full border border-white/5">
                <div className="flex items-center gap-1">
                  <span className="icon-[mdi--shopping-outline] text-zinc-400 text-[11px]" />
                  <span className="text-[10px] font-black text-zinc-300">{sales}</span>
                </div>
                <div className="w-[1px] h-2.5 bg-white/10" />
                <div className="flex items-center gap-1">
                  <span className="icon-[mdi--star] text-amber-400 text-[11px]" />
                  <span className="text-[10px] font-black text-zinc-300">{rating}</span>
                </div>
              </div>
            </div>
          </div>

          {/* CTA Button */}
          <button className="w-10 h-10 flex items-center justify-center bg-zinc-800 hover:bg-primary rounded-xl transition-all group/btn shadow-xl active:scale-90 border border-white/5 shrink-0">
            <span className="icon-[mdi--cart-outline] text-primary group-hover/btn:text-black text-lg" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;