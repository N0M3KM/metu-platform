"use client"; // Required for useState and useEffect

import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import ProductCard from '../../components/card/ProductCard';
import ProductPageSideNavbar from '../../components/navbar/SideProductPageNavbar';

export default function ProductPage() {
  const [loading, setLoading] = useState(true);

  // แทนที่จะใช้ useEffect ในหน้า ProductPage ให้ทำแบบนี้:
  const { data: products, isLoading, isError } = useQuery({
    queryKey: ['products'],
    queryFn: async () => {
      const res = await fetch('http://localhost:4000/api/products');
      if (!res.ok) throw new Error('Fetch failed');
      return res.json();
    }
  });

  return (
    <div className="min-h-screen bg-gradient-dark-golden">
      <div className="flex pt-[128px]">
        <ProductPageSideNavbar />
        <main className="ml-64 flex-1 p-12">
          <header className="mb-12">
            <h1 className="text-5xl font-extrabold font-headline tracking-tighter mb-2 text-white">
              The Collection
            </h1>
            <p className="text-gray-400 max-w-lg">
              Discover exclusive assets, models, and courses curated for professionals.
            </p>
          </header>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-8">
            {loading ? (
              <p className="text-white">Loading products...</p>
            ) : (
              products.map((p, i) => (
                <ProductCard key={i} {...p} />
              ))
            )}
          </div>
        </main>
      </div>
    </div>
  );
}