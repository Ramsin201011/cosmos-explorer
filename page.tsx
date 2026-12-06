 "use client";
import dynamic from "next/dynamic";
import { useState } from "react";
import { Orbit, Search, Play, Pause, Gauge, Telescope, Rocket, Sparkles } from "lucide-react";
import planets from "@/data/planets.json";
import type { Planet } from "@/lib/types";
import { useCosmosStore } from "@/store/useCosmosStore";
import InfoPanel from "@/components/InfoPanel";
const PlanetScene = dynamic(()=>import("@/components/PlanetScene"),{ssr:false,loading:()=> <div className="absolute inset-0 grid place-items-center text-violet-200">در حال آماده‌سازی صحنه سه‌بعدی…</div>});
const SurfaceScene = dynamic(()=>import("@/components/SurfaceScene"),{ssr:false});
export default function Home() {
  const mode=useCosmosStore(s=>s.mode), setMode=useCosmosStore(s=>s.setMode);
  const selected=useCosmosStore(s=>s.selected), setSelected=useCosmosStore(s=>s.setSelected);
  const speed=useCosmosStore(s=>s.timeScale), setSpeed=useCosmosStore(s=>s.setTimeScale);
  const compressed=useCosmosStore(s=>s.compressed), toggleScale=useCosmosStore(s=>s.toggleScale);
  const [query,setQuery]=useState("");
  const list=(planets as Planet[]).filter(p=>(p.name+p.englishName).toLowerCase().includes(query.toLowerCase()));
  return <main className="relative min-h-screen overflow-hidden bg-space-950">
    <div className="starfield absolute inset-0 opacity-50"/>
    {mode==="system"?<PlanetScene/>:<SurfaceScene/>}
    <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between p-4 md:px-7">
      <div className="glass flex items-center gap-3 rounded-2xl px-4 py-3"><div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-cyan-400"><Orbit size={20}/></div><div><div className="font-bold tracking-wide">COSMOS EXPLORER</div><div className="text-[10px] text-slate-400">سامانه کاوش سه‌بعدی فضا</div></div></div>
      <div className="glass hidden items-center gap-2 rounded-xl px-4 py-3 text-xs text-slate-300 md:flex"><Sparkles size={14} className="text-amber-300"/> نسخه آزمایشی تعاملی · داده‌های مرجع ناسا</div>
    </header>
    {mode==="system" && <>
      <section className="absolute left-4 top-24 z-10 w-56 md:left-7 md:w-64">
        <div className="glass rounded-2xl p-3">
          <div className="mb-3 flex items-center gap-2 text-sm font-semibold"><Telescope size={16} className="text-cyan-300"/> کاوش منظومه</div>
          <div className="flex items-center gap-2 rounded-lg border border-white/10 bg-black/20 px-3"><Search size={14} className="text-slate-400"/><input value={query} onChange={e=>setQuery(e.target.value)} placeholder="جستجوی سیاره…" className="w-full bg-transparent py-2 text-xs outline-none"/></div>
          <div className="mt-2 max-h-[42vh] space-y-1 overflow-y-auto">{list.map(p=><button key={p.id} onClick={()=>setSelected(p)} className={`flex w-full items-center gap-3 rounded-xl px-2 py-2 text-right text-xs transition ${selected?.id===p.id?"bg-violet-500/25":"hover:bg-white/10"}`}><span className="h-3 w-3 rounded-full" style={{background:p.color}}/><span className="flex-1">{p.name}</span><span className="text-[10px] text-slate-500">{p.englishName}</span></button>)}</div>
        </div>
        <div className="glass mt-3 rounded-2xl p-3">
          <div className="mb-2 flex items-center gap-2 text-xs font-semibold"><Gauge size={14}/> کنترل زمان</div>
          <input aria-label="سرعت زمان" type="range" min="0" max="8" step=".25" value={speed} onChange={e=>setSpeed(Number(e.target.value))} className="w-full accent-violet-400"/>
          <div className="flex justify-between text-[10px] text-slate-400"><span>توقف</span><span>{speed.toFixed(2)}×</span><span>سریع</span></div>
          <button onClick={toggleScale} className="mt-3 w-full rounded-lg border border-white/10 px-2 py-2 text-xs">{compressed?"مقیاس فشرده: روشن":"مقیاس فشرده: خاموش"}</button>
        </div>
      </section>
      <div className="absolute bottom-5 left-1/2 z-10 flex -translate-x-1/2 gap-2">
        <button onClick={()=>setSpeed(speed===0?1:0)} className="glass flex items-center gap-2 rounded-xl px-4 py-3 text-xs">{speed===0?<Play size={15}/>:<Pause size={15}/>} {speed===0?"ادامه":"توقف"}</button>
        <button onClick={()=>setSelected(null)} className="glass rounded-xl px-4 py-3 text-xs">نمای کلی</button>
      </div>
      <div className="absolute bottom-5 right-5 z-10 hidden glass rounded-xl px-3 py-2 text-[10px] text-slate-400 md:block">چرخش: کشیدن ماوس · بزرگ‌نمایی: اسکرول · انتخاب: کلیک روی جرم</div>
    </>}
    {mode==="surface" && <div className="absolute right-4 top-24 z-10 glass rounded-xl p-3 text-xs">حالت سطح · {selected?.name ?? "مریخ"}<div className="mt-1 text-slate-400">برای کنترل حرکت، روی صحنه کلیک کن.</div></div>}
    <InfoPanel/>
    <footer className="absolute bottom-2 right-1/2 z-10 translate-x-1/2 text-[9px] text-slate-600">مدل نمایشی آموزشی است؛ مدارها و مقیاس‌ها برای خوانایی بصری ساده‌سازی شده‌اند.</footer>
  </main>;
}