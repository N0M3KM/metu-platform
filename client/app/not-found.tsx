"use client";

import { useRouter } from 'next/navigation';

export default function NotFound() {
  const router = useRouter();
  
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-black text-white">
      <h2 className="text-3xl font-bold">Route not found</h2>
      <p className="mt-4 text-zinc-400">You've reached a dead end.</p>
      <button 
        onClick={() => router.push('/store')}
        className="mt-6 px-6 py-2 bg-amber-500 text-black rounded-lg font-bold"
      >
        Return to Safety
      </button>
    </div>
  );
}