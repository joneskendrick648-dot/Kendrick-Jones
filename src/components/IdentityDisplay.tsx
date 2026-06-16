import React, { useState, useEffect } from "react";
import { Sparkles, Calendar, Moon, Compass, ShieldAlert, Sparkle, RefreshCw } from "lucide-react";
import { calculateBirthCard, getPlanetaryPeriodForUser, SUIT_INFOS_MAP } from "../constants";
import { CardologyCard, PlanetaryPeriod } from "../types";

interface IdentityDisplayProps {
  onIdentityUpdate: (birthCard: CardologyCard & { isJoker: boolean }, period: PlanetaryPeriod, birthdayString: string) => void;
}

export default function IdentityDisplay({ onIdentityUpdate }: IdentityDisplayProps) {
  const [birthMonth, setBirthMonth] = useState<number>(() => {
    const saved = localStorage.getItem("codex_birth_month");
    return saved ? parseInt(saved, 10) : 6; // default June
  });
  const [birthDay, setBirthDay] = useState<number>(() => {
    const saved = localStorage.getItem("codex_birth_day");
    return saved ? parseInt(saved, 10) : 16; // default 16
  });
  const [isCalculated, setIsCalculated] = useState<boolean>(() => {
    return !!localStorage.getItem("codex_birth_month");
  });

  const [localBirthCard, setLocalBirthCard] = useState<(CardologyCard & { isJoker: boolean }) | null>(null);
  const [localPeriod, setLocalPeriod] = useState<PlanetaryPeriod | null>(null);
  const [daysElapsed, setDaysElapsed] = useState<number>(0);

  useEffect(() => {
    if (isCalculated) {
      calculateAll();
    }
  }, [isCalculated, birthMonth, birthDay]);

  const calculateAll = () => {
    const card = calculateBirthCard(birthMonth, birthDay);
    const { period, daysElapsed: elapsed } = getPlanetaryPeriodForUser(birthMonth, birthDay);
    
    setLocalBirthCard(card);
    setLocalPeriod(period);
    setDaysElapsed(elapsed);

    // Persist
    localStorage.setItem("codex_birth_month", birthMonth.toString());
    localStorage.setItem("codex_birth_day", birthDay.toString());

    // Format birth date string
    const dateObj = new Date(2026, birthMonth - 1, birthDay);
    const dateFormatted = dateObj.toLocaleDateString("en-US", { month: "long", day: "numeric" });
    onIdentityUpdate(card, period, dateFormatted);
  };

  const handleCalculate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsCalculated(true);
    calculateAll();
  };

  const handleReset = () => {
    localStorage.removeItem("codex_birth_month");
    localStorage.removeItem("codex_birth_day");
    setIsCalculated(false);
    setLocalBirthCard(null);
    setLocalPeriod(null);
  };

  // Get suit colors/styles
  const getSuitStyles = (suitName: string) => {
    return SUIT_INFOS_MAP[suitName as keyof typeof SUIT_INFOS_MAP] || {
      themeColor: "text-zinc-400 bg-zinc-500/10 border-zinc-500/20",
      element: "Unknown",
      stageName: "Unknown",
      description: "",
      glowColor: "rgba(100, 116, 139, 0.15)"
    };
  };

  // Suit HTML symbol
  const getSuitSymbol = (suit: string) => {
    switch (suit) {
      case "Hearts": return "♥";
      case "Clubs": return "♣";
      case "Diamonds": return "♦";
      case "Spades": return "♠";
      default: return "?";
    }
  };

  // Monthly options
  const months = [
    { value: 1, name: "January" },
    { value: 2, name: "February" },
    { value: 3, name: "March" },
    { value: 4, name: "April" },
    { value: 5, name: "May" },
    { value: 6, name: "June" },
    { value: 7, name: "July" },
    { value: 8, name: "August" },
    { value: 9, name: "September" },
    { value: 10, name: "October" },
    { value: 11, name: "November" },
    { value: 12, name: "December" }
  ];

  // Days in month calculation
  const getDaysInMonth = (m: number) => {
    if (m === 2) return 29; // handle leap year
    if ([4, 6, 9, 11].includes(m)) return 30;
    return 31;
  };

  return (
    <div id="identity-section" className="bg-stone-900/60 border border-amber-500/10 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden">
      {/* Decorative stars */}
      <div className="absolute top-4 right-4 text-amber-500/20">
        <Sparkle className="w-8 h-8 animate-pulse" />
      </div>
      <div className="absolute bottom-4 left-4 text-amber-500/10">
        <Moon className="w-10 h-10" />
      </div>

      {!isCalculated ? (
        <div className="max-w-md mx-auto text-center" id="birthdate-calculator-form">
          <div className="inline-flex items-center justify-center p-3 mb-4 bg-amber-500/10 rounded-full text-amber-400 border border-amber-400/20">
            <Calendar className="w-6 h-6" />
          </div>
          <h2 className="text-2xl font-serif text-amber-100 mb-2 tracking-wide font-medium">Cosmic Birth Alignment</h2>
          <p className="text-zinc-400 text-sm mb-6 font-mono leading-relaxed">
            In Cardology, your birth date locks you into a specific geometric coordinate of the Grand Solar Spread. Calculate your Birth Card to expose your alchemical signature.
          </p>

          <form onSubmit={handleCalculate} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="flex flex-col text-left">
                <label className="text-xs font-mono text-amber-400/70 mb-1">Birth Month</label>
                <select
                  value={birthMonth}
                  onChange={(e) => {
                    const m = parseInt(e.target.value, 10);
                    setBirthMonth(m);
                    const days = getDaysInMonth(m);
                    if (birthDay > days) setBirthDay(days);
                  }}
                  className="bg-stone-950 border border-amber-500/20 rounded-lg px-3 py-2 text-amber-100 text-sm font-mono focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                  id="select-month"
                >
                  {months.map(m => (
                    <option key={m.value} value={m.value}>{m.name}</option>
                  ))}
                </select>
              </div>

              <div className="flex flex-col text-left">
                <label className="text-xs font-mono text-amber-400/70 mb-1">Birth Day</label>
                <select
                  value={birthDay}
                  onChange={(e) => setBirthDay(parseInt(e.target.value, 10))}
                  className="bg-stone-950 border border-amber-500/20 rounded-lg px-3 py-2 text-amber-100 text-sm font-mono focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                  id="select-day"
                >
                  {Array.from({ length: getDaysInMonth(birthMonth) }, (_, idx) => idx + 1).map(d => (
                    <option key={d} value={d}>{d}</option>
                  ))}
                </select>
              </div>
            </div>

            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-stone-950 font-serif text-sm font-bold tracking-widest uppercase py-3 px-6 rounded-lg shadow-lg hover:shadow-amber-500/20 active:translate-y-px transition duration-200 cursor-pointer"
              id="align-identity-btn"
            >
              Align My Resonance
            </button>
          </form>
        </div>
      ) : (
        localBirthCard && localPeriod && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch" id="cosmic-profile-display">
            {/* Left: Birth Card Visual representation */}
            <div className="lg:col-span-5 flex flex-col items-center justify-center bg-stone-950/60 border border-amber-500/20 rounded-xl p-6 relative overflow-hidden">
              <span className="text-xs font-mono text-amber-400/60 absolute top-4 tracking-wider">YOUR BIRTH CARD</span>
              
              {/* Outer Glow container */}
              <div 
                className="w-48 h-72 rounded-2xl border-2 border-amber-400/40 bg-zinc-900 shadow-2xl flex flex-col justify-between p-4 my-8 relative cursor-default transition duration-300 hover:border-amber-400 select-none overflow-hidden"
                style={{ boxShadow: `0 25px 50px -12px ${getSuitStyles(localBirthCard.suit).glowColor}` }}
              >
                {/* Micro-seal backing */}
                <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] text-[180px] pointer-events-none font-serif">
                  {getSuitSymbol(localBirthCard.suit)}
                </div>

                {/* Top Corner */}
                <div className="flex flex-col items-center justify-start self-start">
                  <span className={`text-2xl font-serif leading-none font-bold ${localBirthCard.suit === 'Hearts' || localBirthCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                    {localBirthCard.isJoker ? "JK" : localBirthCard.value === 1 ? "A" : localBirthCard.value === 11 ? "J" : localBirthCard.value === 12 ? "Q" : localBirthCard.value === 13 ? "K" : localBirthCard.value}
                  </span>
                  <span className={`text-lg mt-1 leading-none ${localBirthCard.suit === 'Hearts' || localBirthCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                    {getSuitSymbol(localBirthCard.suit)}
                  </span>
                </div>

                {/* Center Symbol */}
                <div className="flex flex-col items-center justify-center">
                  <span className={`text-6xl ${localBirthCard.isJoker ? 'text-amber-400 filter drop-shadow-[0_0_12px_rgba(251,191,36,0.5)]' : localBirthCard.suit === 'Hearts' || localBirthCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                    {getSuitSymbol(localBirthCard.suit)}
                  </span>
                  <span className="text-xs font-mono text-zinc-400 mt-3 font-semibold uppercase tracking-[0.2em]">
                    {localBirthCard.name}
                  </span>
                </div>

                {/* Bottom Corner (inverted) */}
                <div className="flex flex-col items-center justify-start self-end rotate-180">
                  <span className={`text-2xl font-serif leading-none font-bold ${localBirthCard.suit === 'Hearts' || localBirthCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                    {localBirthCard.isJoker ? "JK" : localBirthCard.value === 1 ? "A" : localBirthCard.value === 11 ? "J" : localBirthCard.value === 12 ? "Q" : localBirthCard.value === 13 ? "K" : localBirthCard.value}
                  </span>
                  <span className={`text-lg mt-1 leading-none ${localBirthCard.suit === 'Hearts' || localBirthCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                    {getSuitSymbol(localBirthCard.suit)}
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-3">
                <span className="text-xs font-mono text-zinc-400">Aligned on:</span>
                <span className="text-xs font-mono text-amber-500 font-bold uppercase tracking-wider">
                  {months[birthMonth - 1].name} {birthDay}
                </span>
                <button
                  onClick={handleReset}
                  className="p-1.5 hover:bg-stone-800 text-zinc-400 hover:text-amber-400 rounded-lg transition"
                  title="Recalculate Alignment"
                  id="recalculate-alignment-btn"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>

            {/* Right: Esoteric explanations */}
            <div className="lg:col-span-7 flex flex-col justify-between py-2 space-y-6">
              {/* Profile Details */}
              <div>
                <h3 className="text-2xl font-serif text-amber-100 font-semibold mb-1 tracking-wide">
                  {localBirthCard.isJoker ? "The Sacred Joker" : `The ${localBirthCard.name}`}
                </h3>
                <div className="flex flex-wrap gap-2 my-2">
                  <span className={`text-xs px-2.5 py-1 rounded-full border ${getSuitStyles(localBirthCard.suit).themeColor} font-mono uppercase tracking-wider`}>
                    Stage: {getSuitStyles(localBirthCard.suit).stageName}
                  </span>
                  <span className="text-xs px-2.5 py-1 rounded-full bg-stone-800 text-stone-300 border border-stone-700 font-mono uppercase tracking-wider">
                    Element: {getSuitStyles(localBirthCard.suit).element}
                  </span>
                </div>
                <p className="text-zinc-300 text-sm leading-relaxed mt-3">
                  {getSuitStyles(localBirthCard.suit).description}
                </p>
                
                {/* Numerology Seal / Court seal */}
                <div className="mt-4 p-4 rounded-xl border border-amber-500/5 bg-stone-900/30">
                  <h4 className="text-xs font-mono text-amber-400/80 uppercase tracking-widest font-semibold mb-1">
                    {localBirthCard.isJoker ? "Primal Essence" : localBirthCard.courtSealName ? "The Court Seal" : "Sephirothic Numerology"}
                  </h4>
                  <p className="text-sm font-serif text-amber-100/90 font-medium mb-1">
                    {localBirthCard.isJoker ? "Prima Materia" : localBirthCard.courtSealName || localBirthCard.numerologyName}
                  </p>
                  <p className="text-xs text-zinc-400 leading-relaxed">
                    {localBirthCard.isJoker ? "Representing chaotic dualisms, infinity, and cosmic unpredictability. The Joker acts beyond the standard calendar, embodying pure potential and ultimate sovereignty." : 
                     localBirthCard.courtSealName ? "An elemental archetype of royal governance, ruling either their internal waters (Queens), quick-silver realms of communication (Jacks), or physical structure (Kings)." : 
                     "Every pip is connected with the Kabbalistic Tree of Life, tracking the descent of divine intent to solid material patterns."}
                  </p>
                </div>
              </div>

              {/* Active planetary period block */}
              <div className="border-t border-amber-500/10 pt-4">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-500/10 rounded-xl text-amber-400 border border-amber-400/20 flex flex-col items-center justify-center min-w-[52px]">
                    <span className="text-2xl leading-none font-serif font-bold">{localPeriod.symbol}</span>
                    <span className="text-[10px] font-mono uppercase mt-1">Period</span>
                  </div>
                  <div>
                    <h4 className="text-xs font-mono text-amber-400/80 uppercase tracking-widest font-semibold">Active Planetary period</h4>
                    <h3 className="text-base font-serif text-amber-100 font-medium my-0.5">
                      {localPeriod.name} Period <span className="text-zinc-500 font-mono text-xs">({daysElapsed} / 364 days completed)</span>
                    </h3>
                    <p className="text-xs font-mono text-zinc-400 mb-1">
                      <strong className="text-amber-500">Key Focus:</strong> {localPeriod.focus}
                    </p>
                    <p className="text-zinc-300 text-xs leading-relaxed">
                      {localPeriod.description}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )
      )}
    </div>
  );
}
