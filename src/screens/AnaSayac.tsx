// AUTO-GENERATED from Stitch — DO NOT modify layout or CSS
// Screen: Ana Sayaç
// 
// AGENT INSTRUCTIONS:
// 1. DO NOT change className values or layout structure
// 2. Add useState for dynamic values (replace hardcoded text)
// 3. Add onClick/onChange handlers to interactive elements
// 4. Replace placeholder data with props/state

import { useState } from "react";

interface AnaSayacProps {}

export function AnaSayac(props: AnaSayacProps) {
  return (
    <>
      {/*  TopAppBar Section  */}
      <header className="bg-[#0c1322] w-full top-0 sticky z-50">
      <div className="flex justify-between items-center px-8 py-6 w-full max-w-screen-2xl mx-auto">
      <div className="flex items-center gap-4">
      <span className="text-xl font-bold tracking-tighter text-[#dce2f7]">Sayaç Uygulaması</span>
      </div>
      <nav className="hidden md:flex gap-8 items-center">
      <a className="text-[#dce2f7] font-headline font-medium uppercase tracking-[0.05em] text-[0.75rem] transition-colors duration-200" href="#">Counters</a>
      <a className="text-[#dce2f7]/60 font-headline font-medium uppercase tracking-[0.05em] text-[0.75rem] hover:text-[#dce2f7] transition-colors duration-200" href="#">Analytics</a>
      <a className="text-[#dce2f7]/60 font-headline font-medium uppercase tracking-[0.05em] text-[0.75rem] hover:text-[#dce2f7] transition-colors duration-200" href="#">Archives</a>
      </nav>
      <div className="flex items-center gap-4">
      <button className="material-symbols-outlined text-[#dce2f7]/60 hover:bg-[#232a3a] p-2 rounded-full transition-colors duration-200" data-icon="history">history</button>
      <button className="material-symbols-outlined text-[#dce2f7]/60 hover:bg-[#232a3a] p-2 rounded-full transition-colors duration-200" data-icon="settings">settings</button>
      </div>
      </div>
      </header>
      {/*  Main Content Area: Kinetic Monolith Layout  */}
      <main className="flex-grow flex items-center justify-center relative overflow-hidden px-6">
      {/*  Subtle Ambient Background Element  */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-[120px] pointer-events-none"></div>
      <section className="relative z-10 w-full max-w-4xl flex flex-col items-center">
      {/*  Context Label  */}
      <div className="mb-8">
      <span className="font-headline font-medium uppercase tracking-[0.2em] text-[0.75rem] text-primary/60">Aktif Sayım</span>
      </div>
      {/*  The Primary Counter Display  */}
      <div className="mb-16 select-none">
      <h1 className="text-[12rem] md:text-[16rem] leading-none font-bold tracking-tighter text-on-background num-font flex items-center justify-center drop-shadow-2xl">
                          42
                      </h1>
      </div>
      {/*  Controls: The Action Orbs  */}
      <div className="flex flex-col md:flex-row items-center gap-12">
      {/*  Decrease Button  */}
      <div className="flex flex-col items-center gap-4">
      <button className="w-20 h-20 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg">
      <span className="material-symbols-outlined text-4xl" data-icon="remove">remove</span>
      </button>
      <span className="font-headline font-medium uppercase tracking-[0.1em] text-[0.65rem] text-secondary/70">Azalt</span>
      </div>
      {/*  Reset Button (Center Focus)  */}
      <div className="flex flex-col items-center gap-4 px-8 border-x border-outline-variant/10">
      <button className="px-8 py-3 rounded-full bg-surface-container-high text-on-surface-variant font-headline font-medium uppercase tracking-[0.1em] text-[0.75rem] transition-all duration-300 hover:bg-surface-container-highest hover:text-on-surface active:scale-95">
                              Sıfırla
                          </button>
      <span className="font-headline font-medium uppercase tracking-[0.1em] text-[0.65rem] opacity-0">.</span>
      </div>
      {/*  Increase Button  */}
      <div className="flex flex-col items-center gap-4">
      <button className="w-20 h-20 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-primary/20">
      <span className="material-symbols-outlined text-4xl" data-icon="add">add</span>
      </button>
      <span className="font-headline font-medium uppercase tracking-[0.1em] text-[0.65rem] text-primary/70">Artır</span>
      </div>
      </div>
      </section>
      </main>
      {/*  Secondary Info: Milestone / History Strip  */}
      <aside className="w-full bg-surface-container-low py-12">
      <div className="max-w-screen-2xl mx-auto px-8">
      <h2 className="font-headline font-bold text-xl mb-8 tracking-tight">Son Kilometre Taşları</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {/*  Milestone Card 1  */}
      <div className="p-6 bg-surface-container rounded-xl flex flex-col gap-2 transition-all duration-300 hover:bg-surface-container-high cursor-default">
      <span className="font-headline font-medium uppercase tracking-[0.05em] text-[0.65rem] text-primary">09:42 — Bugün</span>
      <p className="text-on-surface-variant text-sm font-medium">Hedef değere ulaşıldı: <span className="text-on-surface">40</span></p>
      </div>
      {/*  Milestone Card 2  */}
      <div className="p-6 bg-surface-container rounded-xl flex flex-col gap-2 transition-all duration-300 hover:bg-surface-container-high cursor-default">
      <span className="font-headline font-medium uppercase tracking-[0.05em] text-[0.65rem] text-on-surface-variant/60">Dün — 18:15</span>
      <p className="text-on-surface-variant text-sm font-medium">Günlük toplam: <span className="text-on-surface">128</span></p>
      </div>
      {/*  Milestone Card 3  */}
      <div className="p-6 bg-surface-container rounded-xl flex flex-col gap-2 transition-all duration-300 hover:bg-surface-container-high cursor-default">
      <span className="font-headline font-medium uppercase tracking-[0.05em] text-[0.65rem] text-on-surface-variant/60">12 Haz — 14:00</span>
      <p className="text-on-surface-variant text-sm font-medium">Sayaç sıfırlandı</p>
      </div>
      </div>
      </div>
      </aside>
      {/*  Mobile Bottom Navigation  */}
      <footer className="md:hidden bg-[#0c1322] sticky bottom-0 z-50">
      <div className="flex justify-around items-center py-4 px-2">
      <button className="flex flex-col items-center gap-1 text-blue-400">
      <span className="material-symbols-outlined" data-icon="numbers" style={{fontVariationSettings: "'FILL' 1"}}>numbers</span>
      <span className="text-[0.65rem] font-medium uppercase tracking-tighter">Sayaçlar</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-[#dce2f7]/40">
      <span className="material-symbols-outlined" data-icon="leaderboard">leaderboard</span>
      <span className="text-[0.65rem] font-medium uppercase tracking-tighter">Analiz</span>
      </button>
      <button className="flex flex-col items-center gap-1 text-[#dce2f7]/40">
      <span className="material-symbols-outlined" data-icon="inventory_2">inventory_2</span>
      <span className="text-[0.65rem] font-medium uppercase tracking-tighter">Arşiv</span>
      </button>
      </div>
      </footer>
    </>
  );
}
