"use client";

import React from 'react';
import { Icon } from '@iconify/react';

interface InputFieldProps {
  label: string;
  type: string;
  id: string;
  placeholder: string;
  value: string; // เพิ่ม
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void; // เพิ่ม
  showVisibilityToggle?: boolean;
  isVisible?: boolean;
  onToggle?: () => void;
}

export const InputField: React.FC<InputFieldProps> = ({ 
  label, 
  type, 
  id, 
  placeholder, 
  value,      // เพิ่ม
  onChange,   // เพิ่ม
  showVisibilityToggle,
  isVisible,
  onToggle 
}) => {
  const isPasswordType = type === 'password';
  const inputType = isPasswordType ? (isVisible ? 'text' : 'password') : type;

  return (
    <div className="space-y-1.5">
      <label className="text-[10px] font-black uppercase tracking-[0.15em] text-zinc-500 px-1" htmlFor={id}>
        {label}
      </label>
      <div className="relative">
        <input
          className="w-full px-5 py-4 rounded-xl bg-zinc-900 border border-white/5 text-white focus:outline-none focus:border-metu-yellow transition-all placeholder:text-zinc-700"
          id={id}
          name={id}
          type={inputType}
          placeholder={placeholder}
          value={value}      // เพิ่ม
          onChange={onChange} // เพิ่ม
        />
        
        {showVisibilityToggle && (
          <button 
            className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 hover:text-metu-yellow transition-colors p-1" 
            type="button"
            onClick={onToggle}
          >
            <Icon 
              icon={isVisible ? "mdi:eye-off-outline" : "mdi:eye-outline"} 
              className="text-xl" 
            />
          </button>
        )}
      </div>
    </div>
  );
};