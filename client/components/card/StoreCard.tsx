import React from 'react';
import Image from 'next/image';

interface Store {
  store_id: string;
  name: string;
  description: string;
  profile_image: string; 
  cover_image: string;
  isActive: boolean;
}

interface StoreCardProps {
  store: Store;
  onSelect: (id: string) => void;
}

const StoreCard: React.FC<StoreCardProps> = ({ store, onSelect }) => {
  return (
    <div className="group relative bg-zinc-900/50 rounded-2xl overflow-hidden hover:bg-zinc-900 transition-all duration-300 border border-zinc-800/50 hover:border-amber-400/30">
      {/* Banner Section */}
      <div className="h-32 w-full overflow-hidden relative">
        <Image 
          width={1280}
          height={720}
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110 opacity-60" 
          src={store.cover_image} 
          alt="cover" 
        />
        <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-transparent" />
      </div>

      {/* Profile Image (Floating Avatar) */}
      <div className="relative px-6">
        <div className="absolute -top-10 left-6">
          <div className="w-20 h-20 rounded-xl border-4 border-zinc-950 overflow-hidden bg-zinc-800 shadow-xl">
            <Image width={520} height={520} src={store.profile_image} className="w-full h-full object-cover" alt="profile" />
          </div>
        </div>
      </div>

      {/* Content Section */}
      <div className="p-6 pt-12">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-xl font-bold text-zinc-100 truncate pr-4">{store.name}</h3>
          {store.isActive && (
             <span className="flex h-2 w-2 rounded-full bg-amber-400 shadow-[0_0_8px_#fbbf24]" />
          )}
        </div>
        <p className="text-zinc-400 text-sm mb-6 line-clamp-2 h-10">{store.description}</p>
        
        <button 
          onClick={() => onSelect(store.store_id)}
          className="w-full py-3 px-4 bg-zinc-950 text-zinc-200 border border-zinc-800 rounded-lg font-bold flex items-center justify-center gap-2 hover:bg-amber-400 hover:text-zinc-950 transition-all active:scale-[0.98]"
        >
          Manage Store
          <span className="icon-[mdi:arrow-right] w-4 h-4" />
        </button>
      </div>
    </div>
  );
};

export default StoreCard;