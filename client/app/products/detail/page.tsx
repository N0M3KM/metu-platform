import { ProductGallery } from '../../../components/product/ProductGallery';
import { ProductInfo } from '../../../components/product/ProductInfo';
import { TechnicalSpecs } from '../../../components/product/TechnicalSpecs';
import Navbar from '../../../components/navbar/Navbar';

export default function ProductDetailPage() {
  return (
    <div className="min-h-screen bg-[#0e0e0e] text-white font-body selection:bg-amber-400 selection:text-black">
      <Navbar showCategories={false}/>
      <main className="pt-32 pb-20 px-4 md:px-8 max-w-7xl mx-auto">
        {/* Breadcrumb */}
        <div className="flex items-center gap-2 mb-8 text-zinc-500 text-xs font-bold uppercase tracking-widest">
          <a className="hover:text-amber-400 transition-colors" href="#">Marketplace</a>
          <span className="icon-[mdi:chevron-right]" />
          <a className="hover:text-amber-400 transition-colors" href="#">Digital Sculptures</a>
          <span className="icon-[mdi:chevron-right]" />
          <span className="text-white">The Obsidian Throne</span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Column */}
          <div className="lg:col-span-7 space-y-8">
            <ProductGallery />
            <TechnicalSpecs />
          </div>

          {/* Right Column */}
          <div className="lg:col-span-5">
            <ProductInfo />
          </div>
        </div>

        {/* Detailed Tabs Section */}
        <div className="mt-24 border-t border-white/5 pt-12">
           <div className="flex gap-12 mb-12 border-b border-white/5">
              <button className="pb-4 border-b-2 border-amber-400 text-amber-400 font-headline font-bold">Detailed Overview</button>
              <button className="pb-4 text-zinc-500 hover:text-white font-headline font-bold transition-colors">Reviews (124)</button>
           </div>
           
           <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="md:col-span-2">
                <h2 className="text-2xl font-headline font-extrabold mb-6">The Anatomy of the Throne</h2>
                <p className="text-zinc-400 leading-relaxed mb-8">
                  This asset is the culmination of 200+ hours of sculpting. Unlike standard assets, The Obsidian Throne v.2 
                  utilizes high-fidelity displacement maps that react dynamically to your scene's primary light sources.
                </p>
                <div className="grid grid-cols-2 gap-4">
                  <div className="h-48 bg-zinc-900 rounded-xl border border-white/5" />
                  <div className="h-48 bg-zinc-900 rounded-xl border border-white/5" />
                </div>
              </div>
              
              <aside className="space-y-6">
                <div className="bg-zinc-900/50 p-6 rounded-xl border border-white/5">
                  <h3 className="font-headline font-bold mb-4">Related Assets</h3>
                  <RelatedItem name="Obsidian Pillar Set" price="$45" />
                  <RelatedItem name="Gothic Floor Tiles" price="$29" />
                </div>
              </aside>
           </div>
        </div>
      </main>
    </div>
  );
}

const RelatedItem = ({ name, price }: { name: string; price: string }) => (
  <div className="flex gap-4 group cursor-pointer mb-4 last:mb-0">
    <div className="w-16 h-16 rounded-lg bg-black border border-white/10 group-hover:border-amber-400/50 transition-colors" />
    <div>
      <p className="text-sm font-bold group-hover:text-amber-400 transition-colors">{name}</p>
      <p className="text-amber-400 text-xs font-black mt-1">{price}</p>
    </div>
  </div>
);