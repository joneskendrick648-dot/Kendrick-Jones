import React, { useState, useEffect } from "react";
import { Sparkle, HelpCircle, Shield, Eye, Flame, Moon, Compass, Sparkles } from "lucide-react";
import IdentityDisplay from "./components/IdentityDisplay";
import CardOracle from "./components/CardOracle";
import GrimoireReference from "./components/GrimoireReference";
import { CardologyCard, PlanetaryPeriod } from "./types";

export default function App() {
  const [birthCard, setBirthCard] = useState<(CardologyCard & { isJoker: boolean }) | null>(null);
  const [activePeriod, setActivePeriod] = useState<PlanetaryPeriod | null>(null);
  const [birthdayString, setBirthdayString] = useState<string>("");
  const [currentTime, setCurrentTime] = useState<string>("");

  useEffect(() => {
    // Elegant system time
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }) +
        " | " +
        now.toLocaleTimeString("en-US", { hour: "2-digit", minute: "2-digit", second: "2-digit", hour12: false })
      );
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleIdentityUpdate = (
    card: CardologyCard & { isJoker: boolean },
    period: PlanetaryPeriod,
    birthdayStr: string
  ) => {
    setBirthCard(card);
    setActivePeriod(period);
    setBirthdayString(birthdayStr);
  };

  return (
    <div id="main-application-frame" className="min-h-screen bg-stone-950 text-stone-100 flex flex-col justify-between selection:bg-amber-400 selection:text-stone-950 font-sans">
      
      {/* Mystical Header Banner */}
      <header className="border-b border-amber-500/10 bg-stone-950/90 sticky top-0 z-50 backdrop-blur-md">
        <div className="max-w-5xl mx-auto px-4 py-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border border-amber-500/30 flex items-center justify-center bg-amber-500/5 shadow-inner">
              <Sparkles className="w-5 h-5 text-amber-400 animate-pulse" />
            </div>
            <div>
              <h1 className="text-xl font-serif text-amber-400 font-bold tracking-widest uppercase">THE MASTER CODEX</h1>
              <p className="text-[10px] font-mono text-zinc-500 uppercase tracking-widest">Esoteric Cardology & Sacred Geometry</p>
            </div>
          </div>

          <div className="flex items-center gap-4 text-right">
            <div className="hidden md:block">
              <div className="text-[10px] font-mono text-zinc-500 uppercase tracking-wider">Astrological Clock</div>
              <div className="text-xs font-mono text-amber-400/80 mt-0.5">{currentTime || "Chronomancy calibrating..."}</div>
            </div>
          </div>
        </div>
      </header>

      {/* Main Container Area */}
      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12 flex-grow w-full space-y-10">
        
        {/* Welcome Callout & Decorative Divider */}
        <section className="text-center md:pb-4 space-y-3">
          <span className="text-amber-500/40 text-sm">✦ ✧ ✦</span>
          <h2 className="text-3xl md:text-4xl font-serif text-amber-100 italic tracking-wide font-light">
            "Observe the architecture of reality."
          </h2>
          <p className="text-zinc-400 text-xs font-mono tracking-wide max-w-xl mx-auto leading-relaxed">
            Compiled for the Master Initiate, this grimoire tracks the astronomical solar cycle. Every suit traces a Great Work, every card acts as an alchemical frequency.
          </p>
        </section>

        {/* Step 1: Birthdate Alignment Module */}
        <section id="step-identity-alignment">
          <IdentityDisplay onIdentityUpdate={handleIdentityUpdate} />
        </section>

        {/* Step 2: The Card Oracle Drawing Portal */}
        <section id="step-card-oracle">
          <CardOracle 
            birthCard={birthCard} 
            activePeriod={activePeriod} 
            birthdayString={birthdayString} 
          />
        </section>

        {/* Step 3: Cardology Systems Reference Directory */}
        <section id="step-grimoire-reference">
          <GrimoireReference />
        </section>

      </main>

      {/* Footer System Credits and Disclaimer */}
      <footer className="border-t border-amber-500/5 bg-stone-950 py-8 mt-12 text-center text-zinc-600">
        <div className="max-w-5xl mx-auto px-4 space-y-3">
          <div className="flex items-center justify-center gap-4 text-xs font-mono text-zinc-500">
            <span className="hover:text-amber-500/80 transition duration-150">Thoth Order</span>
            <span>•</span>
            <span className="hover:text-amber-500/80 transition duration-150">Magian Cadence</span>
            <span>•</span>
            <span className="hover:text-amber-500/80 transition duration-150">Alchemical Rhythms</span>
          </div>
          <p className="text-[10px] font-mono text-zinc-600 max-w-md mx-auto leading-relaxed">
            The mathematical sum of the 52-card calendar equals 364, plus the Joker (1.25) totals 365.25. Cardology operates as an astronomical clock. Access with reverence.
          </p>
        </div>
      </footer>
    </div>
  );
}
