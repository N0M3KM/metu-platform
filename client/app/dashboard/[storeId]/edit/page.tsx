"use client";

import { useParams, useRouter } from 'next/navigation';
import { useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';

export default function StoreDashboardPage() {
  const { storeId } = useParams();
  const router = useRouter();

  const { data: store, isLoading, isError } = useQuery({
    queryKey: ['store', storeId],
    queryFn: async () => {
      if (!storeId) throw new Error('No ID');
      
      // ไม่ต้องใช้ token จาก localStorage อีกต่อไป
      const res = await fetch(`http://localhost:4000/api/store/${storeId}/verify`, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json'
        },
        credentials: 'include' // สำคัญมาก: ส่ง Cookie ของคุณไปที่ Backend
      });

      if (res.status === 401) throw new Error('Unauthorized');
      if (!res.ok) return null;
      return res.json();
    },
    staleTime: 1000 * 60 * 5,
    retry: false,
    enabled: !!storeId,
  });

  useEffect(() => {
    if (!isLoading) {
      if (isError || store === null) {
        router.replace('/store'); // ใช้ next/navigation router แทน window.location
      }
    }
  }, [store, isLoading, isError, router]);

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <p className="animate-pulse text-white">Loading store data...</p>
      </div>
    );
  }

  if (!store) return null;

  return (
    <main className="pt-24 pb-12 md:pl-72 pr-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black mb-2 text-white">
          Managing: {store.name}
        </h1>
        <p className="text-zinc-500 mb-8">Store ID: {storeId}</p>
      </div>
    </main>
  );
}