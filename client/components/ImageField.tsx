"use client";

import React, { useState, useCallback } from 'react';
import Cropper from 'react-easy-crop';
import { Icon } from '@iconify/react';
import { getCroppedImg } from '../utils/cropImage';

interface ImageFieldProps {
  label: string;
  aspectRatio: number;
  maxSizeMB: number;
  preview: string | null;
  onImageCropped: (file: File) => void;
  className?: string;
}

export default function ImageField({ label, aspectRatio, maxSizeMB, preview, onImageCropped, className }: ImageFieldProps) {
  const [tempImage, setTempImage] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [croppedAreaPixels, setCroppedAreaPixels] = useState(null);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.size > maxSizeMB * 1024 * 1024) {
      alert(`File too large. Max size is ${maxSizeMB}MB`);
      return;
    }

    const reader = new FileReader();
    reader.addEventListener('load', () => setTempImage(reader.result as string));
    reader.readAsDataURL(file);
  };

  const onCropComplete = useCallback((_: any, pixels: any) => {
    setCroppedAreaPixels(pixels);
  }, []);

  const handleConfirmCrop = async () => {
    if (!tempImage || !croppedAreaPixels) return;
    
    try {
      const blob = await getCroppedImg(tempImage, croppedAreaPixels);
      const file = new File([blob], "upload.jpg", { type: "image/jpeg" });
      onImageCropped(file); 
      setTempImage(null); 
    } catch (e) {
      console.error(e);
    }
};
  return (
    <div className="space-y-3">
      <label className="block text-[10px] font-bold uppercase tracking-widest text-zinc-500">{label}</label>
      
      <div className={`group relative rounded-xl bg-zinc-950 border-2 border-dashed border-zinc-800 overflow-hidden flex flex-col items-center justify-center cursor-pointer hover:border-amber-400/50 transition-all ${className}`}>
        {preview ? (
          <img src={preview} className="w-full h-full object-cover" alt="Preview" />
        ) : (
          <div className="flex flex-col items-center">
            <Icon icon="mdi:image-plus-outline" className="w-8 h-8 text-zinc-700 group-hover:text-amber-400 mb-2" />
            <span className="text-[10px] font-bold text-zinc-600 uppercase">Upload</span>
          </div>
        )}
        <input type="file" accept="image/png, image/jpeg" onChange={onFileChange} className="absolute inset-0 opacity-0 cursor-pointer" />
      </div>

      {tempImage && (
        <div className="fixed inset-0 z-[100] bg-black/90 flex flex-col items-center justify-center p-6 backdrop-blur-sm">
          <div className="relative w-full max-w-2xl aspect-square bg-zinc-900 rounded-2xl overflow-hidden border border-zinc-800">
            <Cropper
              image={tempImage}
              crop={crop}
              zoom={zoom}
              aspect={aspectRatio}
              onCropChange={setCrop}
              onCropComplete={onCropComplete}
              onZoomChange={setZoom}
            />
          </div>
          
          <div className="mt-8 flex gap-4 w-full max-w-2xl">
            <button 
              onClick={() => setTempImage(null)}
              className="flex-1 py-4 rounded-xl bg-zinc-800 font-bold hover:bg-zinc-700 transition-all"
            >
              Cancel
            </button>
            <button 
              onClick={handleConfirmCrop}
              className="flex-1 py-4 rounded-xl bg-amber-400 text-zinc-950 font-bold hover:bg-amber-500 transition-all shadow-[0_0_20px_rgba(251,191,36,0.3)]"
            >
              Confirm Crop
            </button>
          </div>
        </div>
      )}
    </div>
  );
}