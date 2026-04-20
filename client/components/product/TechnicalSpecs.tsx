interface SpecProps {
  label: string;
  value: string;
}

const SpecItem = ({ label, value }: SpecProps) => (
  <div>
    <p className="text-[10px] uppercase tracking-[0.2em] text-zinc-500 mb-1 font-black">
      {label}
    </p>
    <p className="font-headline font-bold text-white text-sm">
      {value}
    </p>
  </div>
);

export const TechnicalSpecs = () => {
  return (
    <section className="bg-zinc-900/40 p-8 rounded-2xl border border-white/5 backdrop-blur-sm">
      <div className="flex items-center gap-3 mb-8">
        <div className="w-8 h-8 rounded-lg bg-amber-400/10 flex items-center justify-center">
          <span className="icon-[mdi:layers-triple-outline] text-amber-400 w-5 h-5" />
        </div>
        <h3 className="font-headline font-black text-lg tracking-tight">
          Technical Specifications
        </h3>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-y-8 gap-x-4">
        <SpecItem label="Format" value=".FBX, .OBJ, .ZTL" />
        <SpecItem label="Polygons" value="1.2M Tris" />
        <SpecItem label="Compatibility" value="Unreal, Blender" />
        <SpecItem label="License" value="Extended Comm." />
      </div>

      {/* Optional: Compatibility Badges */}
      <div className="mt-8 pt-6 border-t border-white/5 flex gap-4">
         <div className="flex items-center gap-2 px-3 py-1.5 bg-black rounded-md border border-white/5">
            <span className="icon-[mdi:check-circle] text-amber-400 w-4 h-4" />
            <span className="text-[10px] font-bold uppercase text-zinc-400">Nanite Ready</span>
         </div>
         <div className="flex items-center gap-2 px-3 py-1.5 bg-black rounded-md border border-white/5">
            <span className="icon-[mdi:check-circle] text-amber-400 w-4 h-4" />
            <span className="text-[10px] font-bold uppercase text-zinc-400">PBR Textures</span>
         </div>
      </div>
    </section>
  );
};