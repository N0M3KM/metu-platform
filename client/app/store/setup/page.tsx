"use client";

import { useState } from 'react';
import { Icon } from '@iconify/react';
import Navbar from '../../../components/navbar/Navbar';
import InputBox from '../../../components/InputBox';
import ImageField from '../../../components/ImageField';

const FocusOption = ({ id, label, description, icon, selected, onChange }: any) => (
  <label className="group relative cursor-pointer">
    <input 
      type="radio" 
      name="focus" 
      className="peer sr-only" 
      checked={selected === id}
      onChange={() => onChange(id)}
    />
    <div className="h-full bg-zinc-900 rounded-xl p-6 border-2 border-transparent peer-checked:border-amber-400 peer-checked:bg-amber-400/5 transition-all flex flex-col items-center text-center">
      <div className="w-14 h-14 rounded-full bg-zinc-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
        <Icon icon={icon} className="text-amber-400 w-8 h-8" />
      </div>
      <span className={`font-bold text-lg mb-1 ${selected === id ? 'text-white' : 'text-zinc-400'}`}>{label}</span>
      <span className="text-xs text-zinc-500">{description}</span>
    </div>
  </label>
);

export default function StoreSetupPage() {
  const [storeName, setStoreName] = useState('');
  const [description, setDescription] = useState('');
  const [storeFocus, setStoreFocus] = useState('3d');

  const [iconFile, setIconFile] = useState<File | null>(null);
  const [bannerFile, setBannerFile] = useState<File | null>(null);
  const [iconPreview, setIconPreview] = useState<string | null>(null);
  const [bannerPreview, setBannerPreview] = useState<string | null>(null);

  const FOCUS_MAP: Record<string, number> = {
    '3d': 1,
    'service': 2,
    'art': 3,
    'all': 4
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>, type: 'icon' | 'banner') => {
    const file = e.target.files?.[0];
    if (!file) return;
    const previewUrl = URL.createObjectURL(file);
    if (type === 'icon') {
      setIconFile(file);
      setIconPreview(previewUrl);
    } else {
      setBannerFile(file);
      setBannerPreview(previewUrl);
    }
  };

 const handleLaunchStore = async () => {
  const formData = new FormData();
  formData.append('name', storeName);
  formData.append('description', description);
  formData.append('business_type', FOCUS_MAP[storeFocus].toString());

  if (!iconFile || !bannerFile) {
      alert("Please upload both a Store Icon and a Store Banner.");
      return;
  }

  formData.append('store_profile', iconFile);
  formData.append('store_cover', bannerFile);

  try {
    const response = await fetch('http://localhost:4000/api/store/setup', {
      method: 'POST',
      body: formData,
      credentials: 'include', // <--- สำคัญมาก: ส่ง Cookie ไปด้วย
      // ไม่ต้องใส่ headers 'Authorization' แล้วครับ
    });

    if (response.ok) {
        alert("Store Created Successfully!");
        // Redirect logic
    } else {
        const errorData = await response.json();
        alert(`Failed to launch: ${errorData.message}`);
    }
  } catch (error) {
    console.error("Upload failed", error);
  }
};

return (
  <div className="min-h-screen bg-zinc-950 text-zinc-100 font-body">
      <main className="pt-32 pb-24 px-6 max-w-5xl mx-auto">
        <header className="mb-16 text-center">
          <h1 className="font-headline text-5xl md:text-6xl font-extrabold tracking-tighter mb-4">Set Up Your Store</h1>
          <p className="text-zinc-400 max-w-xl mx-auto text-lg">Define your digital presence and start reaching collectors.</p>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {/* Identity Section */}
          <div className="md:col-span-8 bg-zinc-900/50 rounded-xl p-8 border border-zinc-800/50">
            <h2 className="font-headline text-xl font-bold mb-8 text-amber-400">Store Identity</h2>
            <div className="space-y-8">
              <InputBox 
                  label="Store Name"
                  placeholder="Neon Catalyst Studio"
                  value={storeName}
                  onChange={(e) => setStoreName(e.target.value)}
                />

              <InputBox 
                  label="Store Description"
                  isTextArea={true}
                  placeholder="Tell your story..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                />
            </div>
          </div>

          {/* Visuals Section (Same as your previous snippet with handleFileChange) */}
          <div className="md:col-span-4 bg-zinc-900/50 rounded-xl p-6 border border-zinc-800/50">
            <h2 className="font-headline text-xl font-bold mb-6 text-amber-400">Visuals</h2>
            <div className="space-y-6">
              {/* Store Icon - 1:1 Aspect, 2MB Limit */}
              <ImageField 
                label="Store Icon"
                aspectRatio={1} 
                maxSizeMB={2}
                preview={iconPreview}
                onImageCropped={(file) => {
                    setIconFile(file);
                    setIconPreview(URL.createObjectURL(file));
                }}
                className="aspect-square w-full"
              />

              {/* Store Banner - 16:9 Aspect, 10MB Limit */}
              <ImageField 
                label="Store Banner"
                aspectRatio={16/9} 
                maxSizeMB={2}
                preview={bannerPreview}
                onImageCropped={(file) => {
                    setBannerFile(file);
                    setBannerPreview(URL.createObjectURL(file));
                }}
                className="aspect-video w-full"
              />
            </div>
          </div>

          {/* Focus Selection */}
          <div className="md:col-span-12 mt-4 bg-zinc-900/30 rounded-2xl p-8 md:p-12 border border-zinc-800/50">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              <FocusOption id="3d" label="3D Model" selected={storeFocus} onChange={setStoreFocus} icon="mdi:cube-outline" />
              <FocusOption id="service" label="Services" selected={storeFocus} onChange={setStoreFocus} icon="mdi:cloud-check-outline" />
              <FocusOption id="art" label="Digital Art" selected={storeFocus} onChange={setStoreFocus} icon="mdi:palette-outline" />
              <FocusOption id="all" label="All-range" selected={storeFocus} onChange={setStoreFocus} icon="mdi:view-dashboard-outline" />
            </div>
          </div>
        </div>

        <div className="flex flex-col items-center mt-8">
          <button 
            onClick={handleLaunchStore}
            className="bg-gradient-to-br from-amber-400 to-amber-600 text-zinc-950 font-headline font-extrabold text-xl py-5 px-16 rounded-lg flex items-center gap-3 active:scale-[0.98] transition-all"
          >
            Launch Store
            <span className="icon-[mdi:rocket-launch-outline] w-6 h-6" />
          </button>
        </div>
      </main>
    </div>
  );
}