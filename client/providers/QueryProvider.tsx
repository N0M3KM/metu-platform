// ตัวอย่าง QueryProvider.tsx
'use client';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { useState } from 'react';

// ในไฟล์ QueryProvider.tsx
const [queryClient] = useState(() => new QueryClient({
  defaultOptions: {
    queries: {
      // ข้อมูลจะมีอายุ 5 นาที ถ้ากลับมาหน้าเดิมภายใน 5 นาที มันจะใช้ Cache ทันที
      staleTime: 1000 * 60 * 5, 
      // ปิดการ Refetch เมื่อกดสลับแท็บไปมา
      refetchOnWindowFocus: false, 
      // ปิดการ Refetch เมื่อ Mount ใหม่ (กด Back กลับมา)
      refetchOnMount: false,
    },
  },
}));