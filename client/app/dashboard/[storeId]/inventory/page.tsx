"use client";

import { useState, useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

type ProductType = "3D Model" | "Course" | "Coding" | "Plugin";
type LicenseType = "Standard License" | "Commercial License" | "Extended/Studio License";
type ProductStatus = "active" | "draft";

interface Tag {
  id: string;
  label: string;
}

interface UploadedImage {
  id: string;
  url: string;
  name: string;
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 mb-6">
      <span className="h-px w-6 bg-amber-400 flex-shrink-0" />
      <span className="text-[10px] font-black uppercase tracking-[0.18em] text-amber-400 font-mono">
        {children}
      </span>
    </div>
  );
}

function FieldLabel({ children, hint }: { children: React.ReactNode; hint?: string }) {
  return (
    <div className="flex justify-between items-center mb-2">
      <label className="text-[11px] font-bold uppercase tracking-[0.12em] text-zinc-400">{children}</label>
      {hint && <span className="text-[10px] text-zinc-600">{hint}</span>}
    </div>
  );
}

function Input({ placeholder, type = "text", className = "", prefix, value, onChange }: {
  placeholder?: string; type?: string; className?: string; prefix?: string;
  value?: string | number; onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}) {
  return (
    <div className="relative">
      {prefix && (
        <span className="absolute left-4 top-1/2 -translate-y-1/2 text-amber-400 font-bold text-sm select-none">
          {prefix}
        </span>
      )}
      <input
        type={type} value={value} onChange={onChange} placeholder={placeholder}
        className={`w-full bg-zinc-950 border border-zinc-800/80 rounded-lg px-4 py-3 text-white text-sm
          placeholder:text-zinc-600 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20
          transition-all duration-200 ${prefix ? "pl-9" : ""} ${className}`}
      />
    </div>
  );
}

function Textarea({ placeholder, rows = 5, value, onChange }: {
  placeholder?: string; rows?: number; value?: string;
  onChange?: (e: React.ChangeEvent<HTMLTextAreaElement>) => void;
}) {
  return (
    <textarea rows={rows} value={value} onChange={onChange} placeholder={placeholder}
      className="w-full bg-zinc-950 border border-zinc-800/80 rounded-lg px-4 py-3 text-white text-sm
        placeholder:text-zinc-600 focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20
        transition-all duration-200 resize-none"
    />
  );
}

function Card({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={`bg-zinc-900/60 border border-zinc-800/60 rounded-2xl p-6 ${className}`}>
      {children}
    </div>
  );
}

function Toggle({ value, onChange, label }: { value: boolean; onChange: () => void; label: string }) {
  return (
    <label className="flex items-center gap-3 cursor-pointer group">
      <div onClick={onChange}
        className={`w-9 h-5 rounded-full relative transition-colors duration-200 flex-shrink-0
          ${value ? "bg-amber-400" : "bg-zinc-700"}`}>
        <span className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow transition-all duration-200
          ${value ? "left-[18px]" : "left-0.5"}`} />
      </div>
      <span className="text-xs font-bold text-zinc-400 group-hover:text-zinc-200 transition-colors">{label}</span>
    </label>
  );
}

// ─── Image Preview Modal ───────────────────────────────────────────────────────
function ImagePreviewModal({ url, onClose }: { url: string; onClose: () => void }) {
  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/85 backdrop-blur-md"
      onClick={onClose}>
      <div className="relative max-w-4xl max-h-[88vh] w-full mx-6" onClick={(e) => e.stopPropagation()}>
        <img src={url} alt="Preview"
          className="w-full h-full object-contain rounded-2xl shadow-2xl border border-zinc-700/40" />
        <button onClick={onClose}
          className="absolute -top-4 -right-4 w-9 h-9 bg-zinc-900 border border-zinc-700 rounded-full
            flex items-center justify-center text-zinc-300 hover:text-white hover:bg-zinc-800 transition-all text-sm font-bold shadow-xl">
          ✕
        </button>
      </div>
    </div>
  );
}

// ─── Media Upload Grid ─────────────────────────────────────────────────────────
function MediaUploadGrid({ images, setImages }: {
  images: UploadedImage[];
  setImages: React.Dispatch<React.SetStateAction<UploadedImage[]>>;
}) {
  const inputRef = useRef<HTMLInputElement>(null);
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [draggingId, setDraggingId] = useState<string | null>(null);

  const handleFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const newImages: UploadedImage[] = files.map((f) => ({
      id: crypto.randomUUID(),
      url: URL.createObjectURL(f),
      name: f.name,
    }));
    setImages((prev) => [...prev, ...newImages]);
    if (inputRef.current) inputRef.current.value = "";
  };

  const removeImage = (id: string) => setImages((prev) => prev.filter((img) => img.id !== id));

  const handleDrop = (targetId: string) => {
    if (!draggingId || draggingId === targetId) return;
    setImages((prev) => {
      const from = prev.findIndex((i) => i.id === draggingId);
      const to = prev.findIndex((i) => i.id === targetId);
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return next;
    });
    setDraggingId(null);
  };

  return (
    <>
      {previewUrl && <ImagePreviewModal url={previewUrl} onClose={() => setPreviewUrl(null)} />}
      <div className="space-y-4">
        {/* Upload zone */}
        <div onClick={() => inputRef.current?.click()}
          className="border-2 border-dashed border-zinc-800 rounded-xl py-10 flex flex-col items-center justify-center
            cursor-pointer hover:border-amber-400/40 hover:bg-zinc-900/40 transition-all duration-200 group">
          <input ref={inputRef} type="file" accept="image/*" multiple className="hidden" onChange={handleFiles} />
          <div className="w-12 h-12 rounded-xl bg-amber-400/10 flex items-center justify-center mb-3
            group-hover:bg-amber-400/20 transition-colors">
            <svg className="w-6 h-6 text-amber-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" />
            </svg>
          </div>
          <p className="text-sm font-bold text-zinc-300">Click to upload images</p>
          <p className="text-[11px] text-zinc-600 mt-1">PNG, JPG, WEBP · Max 25MB · First image becomes Thumbnail</p>
        </div>

        {/* Grid */}
        {images.length > 0 && (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {images.map((img, idx) => (
              <div key={img.id} draggable
                onDragStart={() => setDraggingId(img.id)}
                onDragOver={(e) => e.preventDefault()}
                onDrop={() => handleDrop(img.id)}
                onMouseEnter={() => setHoveredId(img.id)}
                onMouseLeave={() => setHoveredId(null)}
                className="relative aspect-square rounded-xl overflow-hidden border border-zinc-800 cursor-grab active:cursor-grabbing">
                <img src={img.url} alt={img.name} className="w-full h-full object-cover" />

                {idx === 0 && (
                  <div className="absolute top-2 left-2 px-2 py-0.5 bg-amber-400 text-black text-[9px] font-black
                    uppercase tracking-widest rounded-md z-10 shadow-lg">
                    Thumbnail
                  </div>
                )}

                <div className={`absolute inset-0 bg-black/65 flex items-center justify-center gap-2
                  transition-opacity duration-150 ${hoveredId === img.id ? "opacity-100" : "opacity-0"}`}>
                  <button
                    onClick={(e) => { e.stopPropagation(); setPreviewUrl(img.url); }}
                    className="w-9 h-9 bg-white/10 backdrop-blur-sm border border-white/20 rounded-lg
                      flex items-center justify-center text-white hover:bg-white/25 transition-colors"
                    title="Preview full size">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                    </svg>
                  </button>
                  <button
                    onClick={(e) => { e.stopPropagation(); removeImage(img.id); }}
                    className="w-9 h-9 bg-red-500/20 backdrop-blur-sm border border-red-500/30 rounded-lg
                      flex items-center justify-center text-red-400 hover:bg-red-500/35 transition-colors"
                    title="Remove">
                    <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </div>
              </div>
            ))}

            {/* Add more slot */}
            <div onClick={() => inputRef.current?.click()}
              className="aspect-square rounded-xl border-2 border-dashed border-zinc-800 flex items-center justify-center
                cursor-pointer hover:border-amber-400/30 hover:bg-zinc-900/40 transition-all group">
              <svg className="w-6 h-6 text-zinc-700 group-hover:text-amber-400/60 transition-colors"
                fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v16m8-8H4" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </>
  );
}

// ─── Tag Input ─────────────────────────────────────────────────────────────────
function TagInput({ tags, setTags }: {
  tags: Tag[];
  setTags: React.Dispatch<React.SetStateAction<Tag[]>>;
}) {
  const [input, setInput] = useState("");

  const addTag = useCallback((raw: string) => {
    const label = raw.replace(/^#/, "").trim().toLowerCase();
    if (!label || tags.find((t) => t.label === label)) { setInput(""); return; }
    setTags((prev) => [...prev, { id: crypto.randomUUID(), label }]);
    setInput("");
  }, [tags, setTags]);

  const handleKey = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" || e.key === ",") { e.preventDefault(); addTag(input); }
    if (e.key === "Backspace" && !input) setTags((prev) => prev.slice(0, -1));
  };

  return (
    <div className="space-y-3">
      <div className="relative">
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKey}
          onBlur={() => input && addTag(input)}
          placeholder="Type tag and press Enter..."
          className="w-full bg-zinc-950 border border-zinc-800/80 rounded-lg px-4 py-3 text-white text-sm focus:outline-none focus:border-amber-400/50 focus:ring-1 focus:ring-amber-400/20 transition-all duration-200 pr-20"
        />
        {input && (
          <button 
            onClick={() => addTag(input)}
            className="absolute right-3 top-1/2 -translate-y-1/2 px-2.5 py-1 bg-amber-400/15 text-amber-400 text-[10px] font-black uppercase tracking-widest rounded-md hover:bg-amber-400/25 transition-colors"
          >
            Add ↵
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2">
        <AnimatePresence mode="popLayout">
          {tags.map((t) => (
            <motion.span
              key={t.id}
              layout
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.5 }}
              transition={{ type: "spring", stiffness: 400, damping: 25 }}
              className="inline-flex items-center gap-2 pl-1.5 pr-3 py-1.5 bg-zinc-800 text-zinc-200 text-xs font-semibold rounded-full border border-zinc-700 hover:bg-zinc-600 transition-colors"
            >
              <button
                onClick={() => setTags((prev) => prev.filter((x) => x.id !== t.id))}
                className="w-4 h-4 rounded-full text-zinc-300 hover:text-white transition-all flex items-center justify-center text-[9px] font-black leading-none flex-shrink-0"
              >
                ✕
              </button>
              {t.label}
            </motion.span>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ─── Main Page ─────────────────────────────────────────────────────────────────
export default function AddProductPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");
  const [comparePrice, setComparePrice] = useState("");
  const [discount, setDiscount] = useState("");
  const [sku, setSku] = useState("");
  const [stock, setStock] = useState("");
  const [fileFormat, setFileFormat] = useState("");
  const [software, setSoftware] = useState("");
  const [compatibility, setCompatibility] = useState("");
  const [productType, setProductType] = useState<ProductType>("3D Model");
  const [license, setLicense] = useState<LicenseType>("Standard License");
  const [status, setStatus] = useState<ProductStatus>("draft");
  const [tags, setTags] = useState<Tag[]>([]);
  const [taxable, setTaxable] = useState(true);
  const [trackInventory, setTrackInventory] = useState(false);
  const [images, setImages] = useState<UploadedImage[]>([]);

  const productTypes: ProductType[] = ["3D Model", "Course", "Coding", "Plugin"];
  const licenses: LicenseType[] = ["Standard License", "Commercial License", "Extended/Studio License"];

  const discountedPrice =
    price && discount ? (parseFloat(price) * (1 - parseFloat(discount) / 100)).toFixed(2) : null;

  return (
    <div className="min-h-screen bg-zinc-950 text-white font-['Manrope',sans-serif]">
      <main className="pt-16 pb-24 px-8 max-w-screen-xl mx-auto">
        <div className="mb-8 pt-8">
          <h1 className="text-3xl font-black tracking-tighter text-white font-['Plus_Jakarta_Sans',sans-serif]">
            Add Product
          </h1>
          <p className="text-zinc-500 text-sm mt-1">Curate a new asset for the Midnight Marketplace.</p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-[1fr_320px] gap-8 items-start">
          {/* ── Left ── */}
          <div className="space-y-6">
            <Card>
              <SectionLabel>Core Identity</SectionLabel>
              <div className="space-y-5">
                <div>
                  <FieldLabel hint="Required">Product Title</FieldLabel>
                  <Input placeholder="e.g., Cyberpunk Street Modular Kit" value={title}
                    onChange={(e) => setTitle(e.target.value)} className="text-base font-semibold" />
                </div>
                <div>
                  <FieldLabel hint="Supports Markdown">Description</FieldLabel>
                  <Textarea rows={6} placeholder="Describe the artistic vision, technical specs, and what's included..."
                    value={description} onChange={(e) => setDescription(e.target.value)} />
                </div>
              </div>
            </Card>

            <Card>
              <SectionLabel>Visual Assets</SectionLabel>
              <MediaUploadGrid images={images} setImages={setImages} />
            </Card>

            <Card>
              <SectionLabel>Pricing</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <FieldLabel>Price</FieldLabel>
                  <Input type="number" prefix="$" placeholder="0.00" value={price}
                    onChange={(e) => setPrice(e.target.value)} className="text-lg font-bold" />
                </div>
                <div>
                  <FieldLabel hint="Strike-through">Compare at Price</FieldLabel>
                  <Input type="number" prefix="$" placeholder="0.00" value={comparePrice}
                    onChange={(e) => setComparePrice(e.target.value)} />
                </div>
                <div>
                  <FieldLabel hint="Applied to base">Discount (%)</FieldLabel>
                  <Input type="number" placeholder="0" value={discount}
                    onChange={(e) => setDiscount(e.target.value)} />
                  {discountedPrice && (
                    <p className="text-xs text-amber-400 mt-2 font-bold">→ Final price: ${discountedPrice}</p>
                  )}
                </div>
                <div className="flex flex-col justify-end pb-1">
                  <Toggle value={taxable} onChange={() => setTaxable(!taxable)} label="Charge tax on this product" />
                </div>
              </div>
            </Card>

            <Card>
              <SectionLabel>Inventory</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <FieldLabel hint="Stock Keeping Unit">SKU</FieldLabel>
                  <Input placeholder="MC-3DM-001" value={sku} onChange={(e) => setSku(e.target.value)} />
                </div>
                <div>
                  <FieldLabel>Stock Quantity</FieldLabel>
                  <Input type="number" placeholder="Unlimited" value={stock}
                    onChange={(e) => setStock(e.target.value)}
                    className={!trackInventory ? "opacity-40 pointer-events-none" : ""} />
                </div>
              </div>
              <div className="mt-4">
                <Toggle value={trackInventory} onChange={() => setTrackInventory(!trackInventory)}
                  label="Track inventory for this product" />
              </div>
            </Card>

            <Card>
              <SectionLabel>Technical Specs</SectionLabel>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
                <div>
                  <FieldLabel>File Format</FieldLabel>
                  <Input placeholder=".OBJ, .FBX" value={fileFormat} onChange={(e) => setFileFormat(e.target.value)} />
                </div>
                <div>
                  <FieldLabel>Software Required</FieldLabel>
                  <Input placeholder="Blender 3.6+" value={software} onChange={(e) => setSoftware(e.target.value)} />
                </div>
                <div>
                  <FieldLabel>Compatibility</FieldLabel>
                  <Input placeholder="Unreal Engine 5" value={compatibility}
                    onChange={(e) => setCompatibility(e.target.value)} />
                </div>
              </div>
            </Card>
          </div>

          {/* ── Right Sidebar ── */}
          <div className="space-y-4 lg:sticky lg:top-16">

            {/* Publish card */}
            <Card className="border-zinc-700/50">
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">Publish</h3>
              <div className="flex gap-2 mb-5">
                {(["draft", "active"] as ProductStatus[]).map((s) => (
                  <button key={s} onClick={() => setStatus(s)}
                    className={`flex-1 py-2 rounded-lg text-[10px] font-black uppercase tracking-widest transition-all
                      ${status === s
                        ? s === "active"
                          ? "bg-emerald-400/15 text-emerald-400 border border-emerald-400/30"
                          : "bg-zinc-700/60 text-zinc-200 border border-zinc-600"
                        : "bg-zinc-900 text-zinc-600 border border-zinc-800 hover:border-zinc-700"}`}>
                    {s}
                  </button>
                ))}
              </div>
              <div className="space-y-2.5">
                <button onClick={() => setStatus("active")}
                  className="w-full py-3.5 bg-amber-400 text-black font-black text-sm rounded-xl
                    hover:bg-amber-300 active:scale-[0.98] transition-all shadow-lg shadow-amber-400/20
                    font-['Plus_Jakarta_Sans',sans-serif] tracking-tight">
                  Publish Product
                </button>
                <button onClick={() => setStatus("draft")}
                  className="w-full py-3 bg-transparent border border-zinc-800 text-zinc-500 font-bold text-xs
                    rounded-xl hover:bg-zinc-900 hover:text-zinc-300 hover:border-zinc-700 transition-all">
                  Save as Draft
                </button>
              </div>
            </Card>

            {/* Product Type */}
            <Card>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">Product Type</h3>
              <div className="grid grid-cols-2 gap-2">
                {productTypes.map((pt) => (
                  <button key={pt} onClick={() => setProductType(pt)}
                    className={`py-2.5 px-3 rounded-lg text-xs font-bold transition-all text-left
                      ${productType === pt
                        ? "bg-amber-400/15 text-amber-400 border border-amber-400/30"
                        : "bg-zinc-900 text-zinc-500 border border-zinc-800 hover:border-zinc-700 hover:text-zinc-300"}`}>
                    {pt}
                  </button>
                ))}
              </div>
            </Card>

            {/* License */}
            <Card>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">License Variant</h3>
              <div className="space-y-2">
                {licenses.map((l) => (
                  <label key={l} onClick={() => setLicense(l)}
                    className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-all
                      ${license === l
                        ? "bg-amber-400/10 border border-amber-400/25"
                        : "bg-zinc-900 border border-zinc-800 hover:border-zinc-700"}`}>
                    <div className={`w-4 h-4 rounded-full border-2 flex-shrink-0 flex items-center justify-center transition-colors
                      ${license === l ? "border-amber-400 bg-amber-400" : "border-zinc-600"}`}>
                      {license === l && <div className="w-1.5 h-1.5 rounded-full bg-black" />}
                    </div>
                    <span className={`text-xs font-bold ${license === l ? "text-amber-300" : "text-zinc-400"}`}>{l}</span>
                  </label>
                ))}
              </div>
            </Card>

            {/* Tags */}
            <Card>
              <h3 className="text-[10px] font-black uppercase tracking-widest text-zinc-500 mb-4">Tags</h3>
              <TagInput tags={tags} setTags={setTags} />
              <p className="text-[10px] text-zinc-600 mt-3">Press Enter or comma to add a tag</p>
            </Card>

            {/* Summary */}
            {(price || title || images.length > 0) && (
              <Card className="border-amber-400/15 bg-amber-400/[0.025]">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-amber-400/70 mb-4">Summary</h3>
                <div className="space-y-3">
                  {title && (
                    <div className="flex justify-between items-start gap-3">
                      <span className="text-[10px] text-zinc-600 uppercase tracking-widest flex-shrink-0">Title</span>
                      <span className="text-xs font-bold text-zinc-300 text-right truncate max-w-[160px]">{title}</span>
                    </div>
                  )}
                  {price && (
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-zinc-600 uppercase tracking-widest">Price</span>
                      <span className="text-sm font-black text-amber-400">
                        {discountedPrice ? `$${discountedPrice}` : `$${parseFloat(price).toFixed(2)}`}
                        {discount && (
                          <span className="ml-2 text-[10px] line-through text-zinc-600">${parseFloat(price).toFixed(2)}</span>
                        )}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-zinc-600 uppercase tracking-widest">Type</span>
                    <span className="text-xs font-bold text-zinc-300">{productType}</span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="text-[10px] text-zinc-600 uppercase tracking-widest">License</span>
                    <span className="text-xs font-bold text-zinc-300">{license.split(" ")[0]}</span>
                  </div>
                  {images.length > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-zinc-600 uppercase tracking-widest">Images</span>
                      <span className="text-xs font-bold text-zinc-300">{images.length} uploaded</span>
                    </div>
                  )}
                  {tags.length > 0 && (
                    <div className="flex justify-between items-center">
                      <span className="text-[10px] text-zinc-600 uppercase tracking-widest">Tags</span>
                      <span className="text-xs font-bold text-zinc-300">{tags.length} added</span>
                    </div>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>
      </main>

      <footer className="bg-zinc-950 border-t border-zinc-800/50 py-10 px-8">
        <div className="max-w-screen-xl mx-auto flex flex-col md:flex-row justify-between gap-6">
          <div>
            <span className="text-sm font-black text-amber-400 font-['Plus_Jakarta_Sans',sans-serif]">Midnight Curator</span>
            <p className="text-xs text-zinc-600 mt-2 max-w-xs">The premium destination for digital artisans and high-fidelity asset creators.</p>
          </div>
          <div className="flex gap-8 text-xs">
            <div className="space-y-2">
              <p className="font-bold text-zinc-500 uppercase tracking-widest text-[10px]">Resources</p>
              <a href="#" className="block text-zinc-600 hover:text-amber-400 transition-colors">Privacy Policy</a>
              <a href="#" className="block text-zinc-600 hover:text-amber-400 transition-colors">Seller Terms</a>
            </div>
            <div className="space-y-2">
              <p className="font-bold text-zinc-500 uppercase tracking-widest text-[10px]">Network</p>
              <a href="#" className="block text-zinc-600 hover:text-amber-400 transition-colors">Support Center</a>
              <a href="#" className="block text-zinc-600 hover:text-amber-400 transition-colors">API Docs</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
