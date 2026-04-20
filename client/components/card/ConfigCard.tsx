import { useState } from 'react';

interface ConfigCardProps {
  icon: string;
  title: string;
  description: string;
  hasToggle?: boolean;
}

export const ConfigCard = ({ icon, title, description, hasToggle }: ConfigCardProps) => {
  const [isPublic, setIsPublic] = useState(true);

  return (
    <div className="bg-zinc-900/50 p-5 rounded-2xl border border-white/5 hover:border-amber-400/30 transition-all cursor-pointer group">
      <div className="flex justify-between items-center mb-4">
        <span className={`${icon} text-zinc-500 group-hover:text-amber-400 transition-colors w-6 h-6`} />

        {hasToggle && (
          <div
            onClick={() => setIsPublic(!isPublic)}
            className={`relative w-11 h-6 rounded-full cursor-pointer transition-colors duration-300 ${
              isPublic ? 'bg-amber-400' : 'bg-zinc-700'
            }`}
          >
            <div
              className={`absolute top-1 w-4 h-4 rounded-full flex items-center justify-center transition-transform duration-300 ${
                isPublic ? 'translate-x-6 bg-black' : 'translate-x-1 bg-zinc-400'
              }`}
            >
              {isPublic
                ? <span className="icon-[mdi--check] w-3 h-3 text-amber-400" />
                : <span className="icon-[mdi--close] w-3 h-3 text-zinc-600" />
              }
            </div>
          </div>
        )}
      </div>
      <h4 className="text-sm font-black uppercase tracking-tight text-white mb-1 group-hover:text-amber-400 transition-colors">
        {title}
      </h4>
      <p className="text-[11px] text-zinc-500 font-medium leading-tight">
        {description}
      </p>
    </div>
  );
};