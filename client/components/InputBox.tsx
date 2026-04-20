import React from 'react';
import { Icon } from '@iconify/react';

interface InputBoxProps extends React.InputHTMLAttributes<HTMLInputElement | HTMLTextAreaElement> {
  label: string;
  isTextArea?: boolean;
  icon?: string;
  rows?: number;
}

export default function InputBox({ label, isTextArea, icon, rows = 5, ...props}: InputBoxProps) {
  const baseStyles = "w-full bg-zinc-950 border border-zinc-800 rounded-lg px-5 py-4 focus:border-amber-400 focus:ring-1 focus:ring-amber-400/20 transition-all text-white placeholder:text-zinc-600 outline-none";

  return (
    <div className="space-y-3 w-full">
      <label className="block text-[10px] font-bold uppercase tracking-[0.2em] text-zinc-500 ml-1">
        {label}
      </label>
      
      <div className="relative group">
        {icon && (
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-500 group-focus-within:text-amber-400 transition-colors">
            <Icon icon={icon} className="w-5 h-5" />
          </div>
        )}

        {isTextArea ? (
          <textarea
            {...(props as React.TextareaHTMLAttributes<HTMLTextAreaElement>)}
            className={`${baseStyles} resize-none ${icon ? 'pl-12' : ''}`}
            rows={rows}
          />
        ) : (
          <input
            {...(props as React.InputHTMLAttributes<HTMLInputElement>)}
            className={`${baseStyles} ${icon ? 'pl-12' : ''}`}
          />
        )}
      </div>
    </div>
  );
}