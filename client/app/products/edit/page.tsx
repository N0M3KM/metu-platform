"use client";

import React, { useState } from 'react';
import Navbar from '../../../components/navbar/Navbar';
// --- Sub-Components ---

const InputField = ({ label, ...props }: { label: string } & React.InputHTMLAttributes<HTMLInputElement>) => (
  <div className="space-y-2">
    <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider px-1">{label}</label>
    <input 
      className="w-full bg-zinc-950 border-none rounded-lg p-4 text-white focus:ring-1 focus:ring-amber-500 transition-all" 
      {...props} 
    />
  </div>
);

const MediaUpload = ({ title, subtitle, icon }: { title: string, subtitle: string, icon: string }) => (
  <div className="group relative aspect-square bg-zinc-900 border-2 border-dashed border-zinc-800 rounded-xl flex flex-col items-center justify-center cursor-pointer hover:border-amber-500/50 transition-all overflow-hidden">
    <div className="text-center z-10 px-6">
      <span className={`${icon} w-10 h-10 text-amber-500 mx-auto mb-2`} />
      <p className="text-sm font-bold text-white">{title}</p>
      <p className="text-xs text-zinc-500 mt-1">{subtitle}</p>
    </div>
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
  </div>
);

// --- Main Page Component ---

export default function ProductListingPage() {
  const [productType, setProductType] = useState('3D Model');

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 font-sans">
      <Navbar/>

      <main className="pt-24 pb-20 px-6 max-w-7xl mx-auto">
        <div className="mb-12">
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tighter mb-2">List a New Product</h1>
          <p className="text-zinc-400 max-w-2xl">Curate your next masterpiece. Ensure all metadata is accurate for premium placement.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-8 space-y-12">
            <section className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-px w-8 bg-amber-500"></span>
                <h2 className="text-sm font-bold uppercase tracking-widest text-amber-500">Core Identity</h2>
              </div>
              <InputField label="Product Title" placeholder="e.g., Cyberpunk Street Modular Kit" />
              <div className="space-y-2">
                <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider px-1">Product Description</label>
                <textarea 
                  className="w-full bg-zinc-950 border-none rounded-lg p-4 text-white focus:ring-1 focus:ring-amber-500 transition-all resize-none" 
                  placeholder="Describe the artistic vision..." 
                  rows={6}
                />
              </div>
            </section>

            <section className="space-y-6">
              <div className="flex items-center gap-2 mb-4">
                <span className="h-px w-8 bg-amber-500"></span>
                <h2 className="text-sm font-bold uppercase tracking-widest text-amber-500">Visual Assets</h2>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <MediaUpload title="Product Thumbnail" subtitle="1:1 Ratio, Min 1024px" icon='icon-[mdi--tag-outline]' />
                <MediaUpload title="Product Cover" subtitle="16:9 Ratio, Hero Section" icon='icon-[mdi--tag-outline]' />
              </div>
            </section>
          </div>

          {/* Right Column */}
          <div className="lg:col-span-4 space-y-8">
            <div className="bg-zinc-900/50 p-8 rounded-2xl border border-zinc-800 shadow-2xl">
              <h3 className="text-xl font-bold mb-6">Commercial Details</h3>
              <div className="space-y-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider">Product Price</label>
                  <div className="relative">
                    <span className='icon-[mdi--tag-outline] absolute left-4 top-1/2 -translate-y-1/2 text-amber-500 w-5 h-5' />
                    <input type="number" className="w-full bg-zinc-950 border-none rounded-lg py-4 pl-12 pr-4 text-white text-2xl font-bold focus:ring-1 focus:ring-amber-500" placeholder="0.00" />
                  </div>
                </div>
                
                <div className="pt-4 space-y-4">
                  <label className="text-xs font-bold text-zinc-500 uppercase tracking-wider block">Product Type</label>
                  <div className="flex flex-wrap gap-2">
                    {['3D Model', 'Course', 'Script', 'Plugin'].map((type) => (
                      <button 
                        key={type}
                        onClick={() => setProductType(type)}
                        className={`px-4 py-2 rounded-full text-xs font-bold transition-colors ${productType === type ? 'bg-amber-500 text-black' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'}`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button className="w-full bg-gradient-to-br from-amber-400 to-amber-600 text-black font-bold py-5 rounded-xl text-lg shadow-lg shadow-amber-500/10 hover:shadow-amber-500/20 active:scale-[0.98] transition-all">
              Create Product
            </button>
            <button className="w-full bg-transparent border border-zinc-800 text-zinc-400 font-bold py-4 rounded-xl text-sm hover:bg-zinc-900 transition-all">
              Save as Draft
            </button>
          </div>
        </div>
      </main>
    </div>
  );
}