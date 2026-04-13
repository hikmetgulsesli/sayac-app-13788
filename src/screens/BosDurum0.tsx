// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Boş Durum (0)
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface BosDurum0Props {}

export function BosDurum0(props: BosDurum0Props) {
  return (
    <>
      {/*  SideNavBar (Desktop)  */}
      <aside className="hidden md:flex h-screen w-64 left-0 sticky bg-[#0c1322] flex-col py-10 px-6 transition-all duration-300">
      <div className="mb-12">
      <h1 className="text-[#dce2f7] font-black italic text-2xl tracking-tighter">Monolith</h1>
      <p className="font-['Inter'] font-medium uppercase tracking-[0.05em] text-[0.75rem] text-[#dce2f7]/40 mt-1">Premium Precision</p>
      </div>
      <nav className="flex-grow space-y-4">
      <a className="flex items-center gap-4 py-3 px-4 rounded-lg text-blue-400 font-bold border-r-2 border-blue-500 transition-all duration-300" href="#">
      <span className="material-symbols-outlined">numbers</span>
      <span className="font-['Inter'] font-medium uppercase tracking-[0.05em] text-[0.75rem]">Counters</span>
      </a>
      <a className="flex items-center gap-4 py-3 px-4 rounded-lg text-[#dce2f7]/40 hover:bg-[#141b2b] transition-all duration-300" href="#">
      <span className="material-symbols-outlined">leaderboard</span>
      <span className="font-['Inter'] font-medium uppercase tracking-[0.05em] text-[0.75rem]">Analytics</span>
      </a>
      <a className="flex items-center gap-4 py-3 px-4 rounded-lg text-[#dce2f7]/40 hover:bg-[#141b2b] transition-all duration-300" href="#">
      <span className="material-symbols-outlined">inventory_2</span>
      <span className="font-['Inter'] font-medium uppercase tracking-[0.05em] text-[0.75rem]">Archives</span>
      </a>
      </nav>
      <div className="mt-auto flex items-center gap-3 pt-6 border-t border-outline-variant/10">
      <div className="w-10 h-10 rounded-full bg-surface-container-high flex items-center justify-center overflow-hidden">
      <img alt="User Profile" className="w-full h-full object-cover" data-alt="minimalist profile avatar of a user with abstract geometric patterns in shades of blue and deep navy" src="https://lh3.googleusercontent.com/aida-public/AB6AXuD9eEwFlw4n8O0JvK8hYIoxXcKD7a7GveCYXtwXGkvSqJYQDUpS4p6CDCnvycAn2TKoGZgk-XijvwAdzfHvHAPfzbam4L_WnmADzqFyplvpL5HORw794NDd5Skdx32pZEKnNzcyBTe_xv_G1ePPnJsjmpzrRU6wqEANW6949X0XmNorG8JGflAwfYwEviU8LYKrk3tX6BPLrBXnY0-6A4FSEYq2tZJWccOz3xa6Jo5EiR7tQsawh90NqWMmJz5hBHD1sCDvyEqYi_1d"/ />
      </div>
      <div className="flex flex-col">
      <span className="text-[0.75rem] font-bold text-on-surface">Kullanıcı</span>
      <span className="text-[0.65rem] text-on-surface-variant">Premium Plan</span>
      </div>
      </div>
      </aside>
      {/*  Main Content Area  */}
      <main className="flex-grow flex flex-col min-h-screen">
      {/*  TopAppBar  */}
      <header className="w-full top-0 sticky bg-[#0c1322] z-50">
      <div className="flex justify-between items-center px-8 py-6 w-full max-w-screen-2xl mx-auto">
      <div className="flex items-center gap-4">
      <span className="text-xl font-bold tracking-tighter text-[#dce2f7] font-['Inter'] tracking-tight">Chronos</span>
      </div>
      <div className="flex items-center gap-2">
      <button className="p-2 rounded-full text-[#dce2f7]/60 hover:bg-[#232a3a] transition-colors duration-200 active:scale-95 transition-all">
      <span className="material-symbols-outlined">history</span>
      </button>
      <button className="p-2 rounded-full text-[#dce2f7]/60 hover:bg-[#232a3a] transition-colors duration-200 active:scale-95 transition-all">
      <span className="material-symbols-outlined">settings</span>
      </button>
      </div>
      </div>
      </header>
      {/*  Main Canvas  */}
      <div className="flex-grow px-8 pb-12 flex flex-col max-w-screen-2xl mx-auto w-full">
      {/*  Hero Header  */}
      <div className="mt-12 mb-20">
      <h2 className="text-on-surface-variant font-['Inter'] font-medium uppercase tracking-[0.1em] text-[0.75rem] mb-2">GÜNCEL DURUM</h2>
      <h3 className="text-2xl font-bold font-headline tracking-tight text-on-surface">Ana Sayaç (Başlangıç)</h3>
      </div>
      {/*  Kinetic Monolith Counter Display  */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
      {/*  Large Counter Unit (Asymmetric Placement)  */}
      <div className="lg:col-span-7 flex flex-col justify-center">
      <div className="relative group">
      {/*  Digital Artifact Background Glow  */}
      <div className="absolute -inset-20 bg-primary/5 blur-[120px] rounded-full pointer-events-none"></div>
      <div className="relative">
      <span className="block text-[12rem] md:text-[16rem] leading-none font-black tracking-tighter counter-glow text-on-background tabular-nums">
                                      0
                                  </span>
      <div className="mt-4 flex items-center gap-3">
      <div className="w-2 h-2 rounded-full bg-primary animate-pulse"></div>
      <span className="text-[0.75rem] font-bold uppercase tracking-[0.2em] text-primary/80">BEKLEMEDE</span>
      </div>
      </div>
      </div>
      </div>
      {/*  Controls & Contextual Info (Bento Style)  */}
      <div className="lg:col-span-5 space-y-6">
      {/*  Primary Control Card  */}
      <div className="bg-surface-container-low p-8 rounded-xl border border-outline-variant/5 shadow-2xl">
      <div className="flex flex-col gap-6">
      <div className="flex justify-between items-end">
      <div>
      <p className="text-[0.65rem] font-bold text-on-surface-variant uppercase tracking-widest mb-1">OTURUM VERİSİ</p>
      <p className="text-lg font-medium text-on-surface">Henüz veri girişi yok</p>
      </div>
      <span className="material-symbols-outlined text-outline-variant">info</span>
      </div>
      <div className="grid grid-cols-2 gap-4">
      {/*  Increase Orb  */}
      <button className="group relative flex flex-col items-center justify-center py-10 bg-primary-container text-on-primary-container rounded-lg overflow-hidden transition-all duration-300 hover:bg-primary active:scale-95">
      <div className="absolute inset-0 bg-radial-gradient from-primary/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
      <span className="material-symbols-outlined text-4xl mb-2" data-weight="fill">add</span>
      <span className="text-[0.7rem] font-black uppercase tracking-[0.1em]">ARTIR</span>
      </button>
      {/*  Decrease Orb  */}
      <button className="group flex flex-col items-center justify-center py-10 bg-secondary-container text-on-secondary-container rounded-lg transition-all duration-300 hover:opacity-90 active:scale-95">
      <span className="material-symbols-outlined text-4xl mb-2">remove</span>
      <span className="text-[0.7rem] font-black uppercase tracking-[0.1em]">AZALT</span>
      </button>
      </div>
      <button className="w-full py-4 text-[0.75rem] font-black uppercase tracking-[0.2em] text-tertiary hover:bg-surface-container-highest transition-colors rounded-lg">
                                      SAYACI SIFIRLA
                                  </button>
      </div>
      </div>
      {/*  History / Empty State Teaser  */}
      <div className="bg-surface-container-lowest p-6 rounded-xl border border-outline-variant/10">
      <div className="flex items-center justify-between mb-4">
      <h4 className="text-[0.7rem] font-bold uppercase tracking-widest text-on-surface-variant">SON İŞLEMLER</h4>
      <span className="text-[0.65rem] text-outline-variant italic">Kayıt bulunamadı</span>
      </div>
      <div className="flex flex-col items-center justify-center py-8 opacity-20">
      <span className="material-symbols-outlined text-4xl mb-2">blur_off</span>
      <p className="text-[0.7rem] font-medium">Başlamak için bir işlem yapın</p>
      </div>
      </div>
      </div>
      </div>
      {/*  Bottom Detail Grid (Editorial Look)  */}
      <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8 border-t border-outline-variant/10 pt-12">
      <div className="space-y-2">
      <p className="text-[0.65rem] font-black uppercase tracking-widest text-primary/60">İSTATİSTİK</p>
      <p className="text-on-surface text-sm leading-relaxed">Başlangıç noktasındasınız. Bu sayaç hassas zamanlama ve miktar takibi için optimize edilmiştir.</p>
      </div>
      <div className="space-y-2">
      <p className="text-[0.65rem] font-black uppercase tracking-widest text-primary/60">HEDEF</p>
      <p className="text-on-surface text-sm leading-relaxed">Henüz bir hedef belirlenmedi. Ayarlar kısmından günlük veya haftalık kotalar tanımlayabilirsiniz.</p>
      </div>
      <div className="space-y-2">
      <p className="text-[0.65rem] font-black uppercase tracking-widest text-primary/60">SİSTEM NOTU</p>
      <div className="flex items-center gap-2">
      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
      <p className="text-on-surface text-sm font-medium">Senkronize Edildi</p>
      </div>
      </div>
      </div>
      </div>
      </main>
      {/*  BottomNavBar (Mobile Only)  */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-[#0c1322] flex justify-around items-center py-4 px-6 z-50">
      <a className="flex flex-col items-center gap-1 text-blue-500" href="#">
      <span className="material-symbols-outlined" data-weight="fill">numbers</span>
      <span className="text-[0.6rem] font-bold uppercase tracking-tighter">Sayaç</span>
      </a>
      <a className="flex flex-col items-center gap-1 text-[#dce2f7]/60" href="#">
      <span className="material-symbols-outlined">leaderboard</span>
      <span className="text-[0.6rem] font-bold uppercase tracking-tighter">Analiz</span>
      </a>
      <a className="flex flex-col items-center gap-1 text-[#dce2f7]/60" href="#">
      <span className="material-symbols-outlined">inventory_2</span>
      <span className="text-[0.6rem] font-bold uppercase tracking-tighter">Arşiv</span>
      </a>
      </nav>
      {/*  FAB for Quick Start  */}
      <button className="fixed bottom-24 right-8 w-14 h-14 bg-primary text-on-primary rounded-full shadow-2xl flex items-center justify-center md:hidden transition-transform active:scale-90">
      <span className="material-symbols-outlined text-3xl" data-weight="fill">bolt</span>
      </button>
    </>
  );
}
