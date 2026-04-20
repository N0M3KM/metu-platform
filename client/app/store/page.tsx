"use client";

import { useQuery } from '@tanstack/react-query';
import { authClient } from '@/lib/auth-client';
import StoreCard from '../../components/card/StoreCard';
import CreateStoreCard from '../../components/card/CreateStoreCard';
import { useRouter } from 'next/navigation';
import StoreList from '../../components/StoreList';

export default function StoreSelectionPage() {
  const router = useRouter();

  const { data: stores, isLoading, isError, error } = useQuery({
    queryKey: ['stores'],
    queryFn: async () => {
      const response = await fetch('http://localhost:4000/api/store', {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
        },
        // สำคัญมาก: เพื่อให้ Browser แนบคุกกี้ session ไปที่ Port 4000
        credentials: 'include', 
      });

      if (!response.ok) {
        throw new Error('Failed to fetch stores');
      }
      
      return response.json();
    },
    retry: 1,
  });

  const handleSelectStore = (id: string) => {
    router.push(`/dashboard/${id}/edit`);
  };

  return (
    <div className="bg-zinc-950 text-zinc-100 min-h-screen flex flex-col font-body">
      <main className="flex-grow pt-32 pb-20 px-6 max-w-7xl mx-auto w-full">
        <StoreList />
        
        {/* ส่วนแสดงผลข้อมูล */}
        {isLoading ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[1, 2, 3].map(i => (
              <div key={i} className="h-64 bg-zinc-900 animate-pulse rounded-2xl" />
            ))}
          </div>
        ) : isError ? (
          <div className="text-center text-red-400 py-20">
            <p>Failed to load stores: {(error as Error).message}</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {stores?.map((store: any) => (
              <StoreCard key={store.id} store={store} onSelect={handleSelectStore} />
            ))}
            <CreateStoreCard onClick={() => router.push('/store/setup')} />
          </div>
        )}
      </main>
    </div>
  );
}