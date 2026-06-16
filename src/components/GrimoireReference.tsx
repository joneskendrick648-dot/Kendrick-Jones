import React, { useState } from "react";
import { BookOpen, Sparkles, Droplets, Flame, Wind, LandPlot, Moon, Sun, ShieldAlert } from "lucide-react";
import { SUIT_INFOS_MAP, SEPHIROTHIC_MAP, COURT_SEALS_MAP, PLANETARY_PERIODS } from "../constants";

export default function GrimoireReference() {
  const [activeTab, setActiveTab] = useState<"suits" | "numerology" | "courts" | "periods">("suits");

  return (
    <div id="grimoire-reference-section" className="bg-stone-900/60 border border-amber-500/10 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden mt-8">
      <div className="absolute top-4 right-4 text-amber-500/10">
        <BookOpen className="w-12 h-12" />
      </div>

      <div className="mb-6">
        <span className="text-[10px] font-mono tracking-[0.2em] text-amber-500/80 uppercase font-semibold">THE SYSTEM INDEX</span>
        <h3 className="text-xl font-serif text-amber-100 font-semibold mt-1">The Master Codex Library</h3>
        <p className="text-zinc-400 text-xs mt-1 leading-relaxed">
          Explore the exact mathematical and elemental laws governing the Grimoire. Tap into the correspondence matrix of alchemical cardology.
        </p>
      </div>

      {/* Tabs list */}
      <div className="flex border-b border-amber-500/10 gap-2 mb-6 overflow-x-auto pb-1" id="grimoire-reference-tabs">
        <button
          onClick={() => setActiveTab("suits")}
          className={`px-4 py-2 font-serif text-xs font-semibold tracking-wider uppercase border-b-2 transition whitespace-nowrap cursor-pointer ${activeTab === "suits" ? "border-amber-400 text-amber-400" : "border-transparent text-zinc-400 hover:text-zinc-200"}`}
          id="tab-suits-trigger"
        >
          Alchemical Suits
        </button>
        <button
          onClick={() => setActiveTab("numerology")}
          className={`px-4 py-2 font-serif text-xs font-semibold tracking-wider uppercase border-b-2 transition whitespace-nowrap cursor-pointer ${activeTab === "numerology" ? "border-amber-400 text-amber-400" : "border-transparent text-zinc-400 hover:text-zinc-200"}`}
          id="tab-numerology-trigger"
        >
          Sephirothic Pips
        </button>
        <button
          onClick={() => setActiveTab("courts")}
          className={`px-4 py-2 font-serif text-xs font-semibold tracking-wider uppercase border-b-2 transition whitespace-nowrap cursor-pointer ${activeTab === "courts" ? "border-amber-400 text-amber-400" : "border-transparent text-zinc-400 hover:text-zinc-200"}`}
          id="tab-courts-trigger"
        >
          The Court Seals
        </button>
        <button
          onClick={() => setActiveTab("periods")}
          className={`px-4 py-2 font-serif text-xs font-semibold tracking-wider uppercase border-b-2 transition whitespace-nowrap cursor-pointer ${activeTab === "periods" ? "border-amber-400 text-amber-400" : "border-transparent text-zinc-400 hover:text-zinc-200"}`}
          id="tab-periods-trigger"
        >
          Planetary Currents
        </button>
      </div>

      {/* Tab content */}
      <div id="grimoire-reference-content">
        {activeTab === "suits" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="suits-reference-panel">
            {Object.entries(SUIT_INFOS_MAP).map(([suit, info]) => {
              const suitSym = suit === "Hearts" ? "♥" : suit === "Clubs" ? "♣" : suit === "Diamonds" ? "♦" : "♠";
              return (
                <div key={suit} className="p-4 rounded-xl border border-amber-500/5 bg-stone-950/40 hover:border-amber-500/20 transition duration-300">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-serif text-sm font-semibold text-amber-200 flex items-center gap-2">
                      <span className={`${suit === 'Hearts' || suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-300'}`}>{suitSym}</span>
                      {suit}
                    </span>
                    <span className="text-[10px] font-mono text-amber-400 bg-amber-500/10 px-2 py-0.5 rounded uppercase">
                      {info.stage}
                    </span>
                  </div>
                  <p className="text-xs text-zinc-400 font-mono mb-2">
                    Element: <strong className="text-zinc-300">{info.element}</strong> | Season: <strong className="text-zinc-300">{info.season}</strong>
                  </p>
                  <p className="text-xs text-zinc-400 h-16 leading-relaxed overflow-y-auto">
                    {info.description}
                  </p>
                  <div className="mt-2 text-[10px] font-mono text-zinc-500">
                    Governed by: <span className="text-amber-500">{info.governingPlanets}</span>
                  </div>
                </div>
              );
            })}
          </div>
        )}

        {activeTab === "numerology" && (
          <div className="max-h-[360px] overflow-y-auto pr-2 grid grid-cols-1 md:grid-cols-2 gap-4" id="numerology-reference-panel">
            {Object.entries(SEPHIROTHIC_MAP).map(([valNum, info]) => (
              <div key={valNum} className="p-4 rounded-xl border border-amber-500/5 bg-stone-950/40 hover:border-amber-500/25 transition duration-300">
                <div className="flex items-center justify-between mb-1">
                  <span className="font-serif text-sm font-semibold text-amber-100 flex items-center gap-2">
                    {info.title}
                  </span>
                  <span className="text-[10px] font-mono text-amber-400/80 bg-stone-900 border border-amber-500/10 px-2 py-0.5 rounded">
                    {valNum}
                  </span>
                </div>
                <p className="text-[10px] font-mono text-zinc-500 mb-2">
                  Tree: <strong className="text-amber-500/70">{info.kabbalah}</strong>
                </p>
                <p className="text-xs text-zinc-400 leading-relaxed">
                  {info.meaning}
                </p>
              </div>
            ))}
          </div>
        )}

        {activeTab === "courts" && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4" id="courts-reference-panel">
            {Object.entries(COURT_SEALS_MAP).map(([valNum, info]) => (
              <div key={valNum} className="p-4 rounded-xl border border-amber-500/5 bg-stone-950/40 flex flex-col justify-between hover:border-amber-500/25 transition duration-300">
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-8 rounded-full bg-amber-500/10 text-amber-400 border border-amber-400/20 flex items-center justify-center font-bold text-lg">
                      {info.sealSymbol}
                    </div>
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-amber-100">{info.courtName}</h4>
                      <span className="text-[10px] font-mono text-zinc-500">Seal: {info.planetarySeal}</span>
                    </div>
                  </div>
                  <p className="text-xs text-zinc-400 leading-relaxed mb-4">
                    {info.meaning}
                  </p>
                </div>
                <div className="text-[9px] font-mono text-amber-500 bg-amber-500/5 px-2 py-1 rounded text-center border border-amber-500/10 uppercase tracking-widest font-bold">
                  Card Value: {valNum}
                </div>
              </div>
            ))}
          </div>
        )}

        {activeTab === "periods" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 max-h-[360px] overflow-y-auto pr-2" id="periods-reference-panel">
            {PLANETARY_PERIODS.map((period, i) => (
              <div key={i} className="p-4 rounded-xl border border-amber-500/5 bg-stone-950/40 flex gap-3 hover:border-amber-500/25 transition duration-300">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 text-amber-400 border border-amber-400/20 flex items-center justify-center font-bold text-xl mt-1 shrink-0">
                  {period.symbol}
                </div>
                <div>
                  <h4 className="font-serif text-sm font-semibold text-amber-100 flex items-center gap-2">
                    {period.name} Period
                    <span className="text-[9px] font-mono text-zinc-500 uppercase tracking-wider font-normal">({period.planetarySeal})</span>
                  </h4>
                  <p className="text-[10px] font-mono text-amber-400/70 mb-1.5">{period.focus}</p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {period.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
