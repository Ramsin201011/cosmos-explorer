 "use client";
import { motion, AnimatePresence } from "framer-motion";
import { X, ExternalLink, Rocket, Globe2 } from "lucide-react";
import { useCosmosStore } from "@/store/useCosmosStore";
export default function InfoPanel() {
  const planet = useCosmosStore(s => s.selected);
  const setSelected = useCosmosStore(s => s.setSelected);
  const setMode = useCosmosStore(s => s.setMode);
  return <AnimatePresence>{planet && <motion.aside initial={{x:380,opacity:0}} animate={{x:0,opacity:1}} exit={{x:380,opacity:0}} transition={{type:"spring",stiffness:180,damping:24}} className="glass absolute right-4 top-20 bottom-4 z-20 w-[min(360px,calc(100vw-2rem))] overflow-y-auto rounded-3xl p-5">
    <div className="flex items-center justify-between"><span className="text-xs tracking-widest text-violet-300">PLANET DATABASE</span><button onClick={()=>setSelected(null)} aria-label="بستن"><X size={18}/></button></div>
    <div className="mt-5 flex items-center gap-3"><div className="h-14 w-14 rounded-full shadow-glow" style={{background:planet.color}}/><div><h2 className="text-2xl font-bold">{planet.name}</h2><p className="text-xs text-slate-400">{planet.englishName}</p></div></div>
    <p className="mt-4 text-sm leading-7 text-slate-300">{planet.description}</p>
    <div className="mt-5 grid grid-cols-2 gap-2">
      {[
        ["میانگین فاصله",`${planet.distanceAu} AU`],["شعاع",`${planet.radiusKm.toLocaleString("en-US")} km`],
        ["جرم",`${planet.massKg.toExponential(3)} kg`],["گرانش",`${planet.gravity} m/s²`],
        ["دوره مداری",`${planet.orbitalDays.toLocaleString("en-US")} روز`],["چرخش",`${planet.rotationHours} ساعت`],
        ["خروج از مرکز",planet.eccentricity],["شیب مداری",`${planet.inclinationDeg}°`],
        ["انحراف محوری",`${planet.axialTiltDeg}°`],["سرعت فرار",`${planet.escapeVelocityKms} km/s`],
        ["دمای میانگین",`${planet.temperatureC.avg} °C`],["قمرها",planet.moons]
      ].map(([label,value])=><div key={String(label)} className="rounded-xl border border-white/10 bg-white/[.04] p-3"><div className="text-[11px] text-slate-400">{label}</div><div className="mt-1 text-sm font-semibold">{String(value)}</div></div>)}
    </div>
    <div className="mt-4 rounded-xl bg-white/[.04] p-3"><div className="text-xs text-slate-400">جو</div><p className="mt-1 text-sm leading-6">{planet.atmosphere}</p></div>
    <div className="mt-4 flex gap-2">
      <button onClick={()=>setMode("surface")} className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-violet-600 px-3 py-3 text-sm font-bold hover:bg-violet-500"><Globe2 size={16}/> فرود و اکتشاف</button>
      <a href={planet.source} target="_blank" rel="noreferrer" className="flex items-center justify-center rounded-xl border border-white/15 px-3" aria-label="منبع ناسا"><ExternalLink size={17}/></a>
    </div>
    <p className="mt-3 text-[10px] leading-5 text-slate-500">منبع داده‌های پایه: NASA/NSSDC Planetary Fact Sheet. مقادیر دما و برخی ویژگی‌ها بسته به تعریف و مرجع ممکن است متفاوت باشند.</p>
  </motion.aside>}</AnimatePresence>;
}