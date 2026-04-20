import React from 'react';

const CreateStoreCard: React.FC<{ onClick: () => void }> = ({ onClick }) => (
  <div 
    onClick={onClick}
    className="group relative min-h-[300px] flex flex-col items-center justify-center text-center p-8 bg-zinc-950 border-2 border-dashed border-outline-variant/30 rounded-xl hover:border-primary/50 transition-all cursor-pointer"
  >
    <div className="mb-6 h-16 w-16 rounded-full bg-surface-container flex items-center justify-center group-hover:bg-primary-container transition-colors duration-300">
      <span className="material-symbols-outlined text-primary group-hover:text-black text-4xl">add_business</span>
    </div>
    <h3 className="text-2xl font-bold text-on-surface mb-2">Launch New Venture</h3>
    <p className="text-on-surface-variant text-sm mb-8 max-w-[200px]">Create a brand new digital storefront in minutes.</p>
    <div className="px-6 py-2 bg-zinc-900 rounded-full border border-outline-variant group-hover:bg-zinc-800 transition-colors">
      <span className="text-xs font-bold text-on-surface">Get Started</span>
    </div>
  </div>
);

export default CreateStoreCard;