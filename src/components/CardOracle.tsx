import React, { useState, useEffect } from "react";
import { Sparkles, HelpCircle, Eye, Moon, Compass, Loader2, ShieldAlert } from "lucide-react";
import { ALL_DECK_CARDS, SUIT_INFOS_MAP, SEPHIROTHIC_MAP, COURT_SEALS_MAP, getCardByIndex } from "../constants";
import { CardologyCard, PlanetaryPeriod } from "../types";
import Markdown from "react-markdown";

interface CardOracleProps {
  birthCard: (CardologyCard & { isJoker: boolean }) | null;
  activePeriod: PlanetaryPeriod | null;
  birthdayString: string;
}

export default function CardOracle({ birthCard, activePeriod, birthdayString }: CardOracleProps) {
  const [shuffling, setShuffling] = useState(false);
  const [drawnCard, setDrawnCard] = useState<CardologyCard | null>(null);
  const [customQuestion, setCustomQuestion] = useState("");
  const [readingResponse, setReadingResponse] = useState<string>("");
  const [loadingReading, setLoadingReading] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string>("");

  // Three temporary candidate facedown cards
  const [candidates, setCandidates] = useState<number[]>([12, 28, 47]);

  // Regenerate different facedown indexes on initial mount or reset
  const generateFacedownDeck = () => {
    const indices: number[] = [];
    while (indices.length < 5) {
      const idx = Math.floor(Math.random() * 52) + 1;
      if (!indices.includes(idx)) {
        indices.push(idx);
      }
    }
    setCandidates(indices);
    setDrawnCard(null);
    setReadingResponse("");
    setErrorStatus("");
  };

  useEffect(() => {
    generateFacedownDeck();
  }, [birthCard]);

  const handleDrawCard = (index: number) => {
    if (shuffling || drawnCard) return;

    setShuffling(true);
    // Simulate a sacred shuffle duration
    setTimeout(() => {
      const card = getCardByIndex(index);
      setDrawnCard(card);
      setShuffling(false);
    }, 1200);
  };

  const fetchAIMSGMasterCodex = async () => {
    if (!birthCard || !drawnCard) return;
    setLoadingReading(true);
    setReadingResponse("");
    setErrorStatus("");

    try {
      const response = await fetch("/api/reading", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          birthCardName: birthCard.isJoker ? "The Joker" : birthCard.name,
          drawnCardName: drawnCard.name,
          planetaryPeriod: activePeriod ? `${activePeriod.name} Period` : undefined,
          customQuestion: customQuestion.trim() || "General Daily Alignment and Alchemical Guidance"
        })
      });

      if (!response.ok) {
        throw new Error("Failed to receive response from the Codex Sage.");
      }

      const data = await response.json();
      if (data.error) {
        throw new Error(data.error);
      }
      setReadingResponse(data.reading || "The scroll has remained blank. Please try aligning again.");
    } catch (err: any) {
      console.error(err);
      setErrorStatus(err.message || "Unstable planetary currents blocked the ritual. Try drawing again.");
    } finally {
      setLoadingReading(false);
    }
  };

  const getSuitStyles = (suitName: string) => {
    return SUIT_INFOS_MAP[suitName as keyof typeof SUIT_INFOS_MAP] || {
      themeColor: "text-zinc-400 bg-zinc-500/10 border-zinc-500/20",
      element: "Unknown",
      stageName: "Unknown",
      description: "",
      glowColor: "rgba(100, 116, 139, 0.15)"
    };
  };

  const getSuitSymbol = (suit: string) => {
    switch (suit) {
      case "Hearts": return "♥";
      case "Clubs": return "♣";
      case "Diamonds": return "♦";
      case "Spades": return "♠";
      default: return "?";
    }
  };

  // Card Description Details
  const getCardDetails = (c: CardologyCard) => {
    if (c.value <= 10) {
      const info = SEPHIROTHIC_MAP[c.value];
      return {
        concept: info.title,
        kabbalah: info.kabbalah,
        meaning: info.meaning
      };
    } else {
      const info = COURT_SEALS_MAP[c.value];
      return {
        concept: info.courtName,
        kabbalah: info.planetarySeal,
        meaning: info.meaning
      };
    }
  };

  return (
    <div id="oracle-section" className="bg-stone-900/60 border border-amber-500/10 rounded-2xl p-6 md:p-8 shadow-2xl backdrop-blur-md relative overflow-hidden mt-8">
      <div className="absolute top-4 right-4 text-emerald-500/10">
        <Compass className="w-12 h-12" />
      </div>

      <div className="text-center mb-8">
        <span className="text-[10px] font-mono tracking-[0.3em] text-amber-500/80 uppercase font-semibold">THE SACRED RITUAL</span>
        <h2 className="text-2xl font-serif text-amber-100 font-semibold mt-1 tracking-wide">Draw Your Alchemical Catalyst</h2>
        <p className="text-zinc-400 text-sm max-w-xl mx-auto mt-2 leading-relaxed">
          Formulate your question, quiet your thoughts, and draw a single card. This card behaves as a magical catalyst, reacting with your birth coordinates to reveal daily priorities.
        </p>
      </div>

      {!birthCard ? (
        <div className="text-center p-8 bg-black/20 rounded-xl max-w-sm mx-auto border border-dashed border-amber-500/15" id="identity-locked-warning">
          <Moon className="w-8 h-8 text-amber-500/40 mx-auto mb-3 animate-pulse" />
          <h3 className="text-sm font-mono text-zinc-300">Identity Alignment Required</h3>
          <p className="text-xs text-zinc-500 mt-2">
            Please align your birth date at the top of the grimoire to activate the card drawing portal.
          </p>
        </div>
      ) : (
        <div className="space-y-8">
          {/* Card Spread Selection Container */}
          <div>
            {!drawnCard ? (
              <div 
                className="flex flex-wrap justify-center items-center gap-4 py-8 relative min-h-[300px]"
                id="shuffling-deck-selection"
              >
                {shuffling && (
                  <div className="absolute inset-0 bg-stone-950/80 backdrop-blur-xs flex flex-col items-center justify-center rounded-xl z-20">
                    <Loader2 className="w-8 h-8 text-amber-500 animate-spin mb-3" />
                    <span className="text-xs font-mono text-amber-400 tracking-widest uppercase animate-pulse">Shuffling Sacred Vectors...</span>
                  </div>
                )}

                {candidates.map((candIndex, i) => (
                  <button
                    key={i}
                    onClick={() => handleDrawCard(candIndex)}
                    className="group relative w-36 h-56 rounded-xl border border-amber-500/20 bg-gradient-to-br from-zinc-900 to-stone-950 shadow-lg hover:shadow-amber-500/5 hover:-translate-y-4 hover:border-amber-400/60 duration-300 transform transition flex flex-col items-center justify-center overflow-hidden cursor-pointer active:scale-95"
                    id={`facedown-card-${i}`}
                  >
                    {/* Magical Backing Design */}
                    <div className="absolute inset-2 border border-amber-500/10 rounded-lg flex items-center justify-center p-2">
                      <div className="w-full h-full border border-dashed border-amber-500/10 rounded flex flex-col items-center justify-center relative">
                        <div className="text-amber-500/20 group-hover:text-amber-400/40 transition duration-300 text-3xl font-serif">
                          ✧
                        </div>
                        <div className="text-[10px] font-mono tracking-widest text-amber-500/30 group-hover:text-amber-400/50 mt-2 uppercase">
                          CODEX
                        </div>
                        {/* Tiny corner flourishes */}
                        <span className="absolute top-1 left-1 text-[8px] text-amber-500/10 font-serif">✦</span>
                        <span className="absolute bottom-1 right-1 text-[8px] text-amber-500/10 font-serif">✦</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            ) : (
              /* Drawn Card Front Display */
              <div className="flex flex-col items-center py-4" id="drawn-card-result">
                <div 
                  className="w-48 h-72 rounded-2xl border-2 border-amber-400/40 bg-zinc-900 shadow-2xl flex flex-col justify-between p-4 relative cursor-default transition duration-300 overflow-hidden"
                  style={{ boxShadow: `0 25px 50px -12px ${getSuitStyles(drawnCard.suit).glowColor}` }}
                >
                  <div className="absolute inset-0 flex items-center justify-center opacity-[0.02] text-[180px] pointer-events-none font-serif">
                    {getSuitSymbol(drawnCard.suit)}
                  </div>

                  {/* Top Corner */}
                  <div className="flex flex-col items-center justify-start self-start">
                    <span className={`text-2xl font-serif leading-none font-bold ${drawnCard.suit === 'Hearts' || drawnCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                      {drawnCard.value === 1 ? "A" : drawnCard.value === 11 ? "J" : drawnCard.value === 12 ? "Q" : drawnCard.value === 13 ? "K" : drawnCard.value}
                    </span>
                    <span className={`text-lg mt-1 leading-none ${drawnCard.suit === 'Hearts' || drawnCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                      {getSuitSymbol(drawnCard.suit)}
                    </span>
                  </div>

                  {/* Center Symbol */}
                  <div className="flex flex-col items-center justify-center">
                    <span className={`text-6xl ${drawnCard.suit === 'Hearts' || drawnCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                      {getSuitSymbol(drawnCard.suit)}
                    </span>
                    <span className="text-xs font-mono text-zinc-400 mt-3 font-semibold uppercase tracking-[0.2em]">
                      {drawnCard.name}
                    </span>
                  </div>

                  {/* Bottom Corner */}
                  <div className="flex flex-col items-center justify-start self-end rotate-180">
                    <span className={`text-2xl font-serif leading-none font-bold ${drawnCard.suit === 'Hearts' || drawnCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                      {drawnCard.value === 1 ? "A" : drawnCard.value === 11 ? "J" : drawnCard.value === 12 ? "Q" : drawnCard.value === 13 ? "K" : drawnCard.value}
                    </span>
                    <span className={`text-lg mt-1 leading-none ${drawnCard.suit === 'Hearts' || drawnCard.suit === 'Diamonds' ? 'text-rose-500' : 'text-zinc-100'}`}>
                      {getSuitSymbol(drawnCard.suit)}
                    </span>
                  </div>
                </div>

                {/* Draw Explanations */}
                <div className="max-w-xl text-center mt-6">
                  <h3 className="text-xl font-serif text-amber-100 font-semibold">{drawnCard.name}</h3>
                  <div className="flex justify-center gap-2 mt-2">
                    <span className={`text-xs px-2.5 py-1 rounded-full border ${getSuitStyles(drawnCard.suit).themeColor} font-mono uppercase tracking-wider`}>
                      {getSuitStyles(drawnCard.suit).stageName}
                    </span>
                    <span className="text-xs px-2.5 py-1 rounded-full bg-stone-800 text-stone-300 border border-stone-700 font-mono uppercase tracking-wider">
                      {getSuitStyles(drawnCard.suit).element}
                    </span>
                  </div>

                  <div className="mt-4 p-4 rounded-xl border border-amber-500/5 bg-stone-900/40 text-left">
                    <h4 className="text-xs font-mono text-amber-400/80 uppercase tracking-widest font-semibold">
                      {drawnCard.value <= 10 ? "Sephirothic Meaning" : "Planetary Court Seal"}
                    </h4>
                    <p className="text-sm font-serif text-amber-100/90 font-medium mb-1">
                      {getCardDetails(drawnCard).concept} 
                      <span className="text-xs font-mono text-zinc-500 font-normal ml-2">({getCardDetails(drawnCard).kabbalah})</span>
                    </p>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {getCardDetails(drawnCard).meaning}
                    </p>
                  </div>

                  <button
                    onClick={generateFacedownDeck}
                    className="mt-4 text-xs font-mono text-amber-400/80 hover:text-amber-400 underline underline-offset-4 cursor-pointer"
                    id="reset-draw-btn"
                  >
                    Draw From Inherent Vectors Again
                  </button>
                </div>
              </div>
            )}
          </div>

          {/* Formulate Specific Focus (Custom Query Option) & Initiate Reading */}
          {drawnCard && (
            <div className="border-t border-amber-500/10 pt-6 max-w-xl mx-auto" id="custom-inquiry-box">
              <h4 className="text-sm font-serif text-amber-100/95 font-medium mb-2 flex items-center gap-2">
                <HelpCircle className="w-4 h-4 text-amber-400" />
                State Your Alchemical Focus (Optional)
              </h4>
              <textarea
                value={customQuestion}
                onChange={(e) => setCustomQuestion(e.target.value)}
                placeholder="Examples: How do I navigate my relationship bottleneck today? Which mindset serves my financial efforts this afternoon? General cosmic synthesis..."
                rows={3}
                className="w-full bg-stone-950 border border-amber-500/20 rounded-lg p-3 text-sm text-amber-100 placeholder-zinc-500 font-mono focus:outline-none focus:border-amber-400 focus:ring-1 focus:ring-amber-400 transition"
                id="custom-focus-input"
              />

              <button
                onClick={fetchAIMSGMasterCodex}
                disabled={loadingReading}
                className="w-full mt-4 bg-amber-500 hover:bg-amber-400 disabled:bg-amber-500/30 disabled:text-stone-950/40 text-stone-950 font-serif text-sm font-bold tracking-widest uppercase py-3 px-6 rounded-lg shadow-lg hover:shadow-amber-500/25 active:translate-y-px transition duration-200 cursor-pointer flex items-center justify-center gap-2"
                id="unveil-codex-btn"
              >
                {loadingReading ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin" />
                    Channeling Codex Vibrations...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    Consult the Sage of the Codex
                  </>
                )}
              </button>
            </div>
          )}

          {/* AI Response Block: Styled Grimoire Sanctuary */}
          {(loadingReading || readingResponse || errorStatus) && (
            <div 
              className="mt-8 border border-amber-500/10 bg-stone-950/70 rounded-xl p-6 md:p-8 relative"
              id="grimoire-sanctuary-response"
            >
              {/* Outer boundary border */}
              <div className="absolute inset-1 border border-amber-500/5 rounded-lg pointer-events-none" />

              {loadingReading && (
                <div className="flex flex-col items-center justify-center py-10" id="reading-loader">
                  <Loader2 className="w-10 h-10 text-amber-400 animate-spin mb-4" />
                  <p className="text-sm font-serif text-amber-100/90 font-medium animate-pulse">Consulting Esoteric Cardology Grimoires...</p>
                  <p className="text-xs font-mono text-zinc-500 mt-2">Correlating your {birthCard.name} & {drawnCard?.name} under the rules of Thoth.</p>
                </div>
              )}

              {errorStatus && (
                <div className="text-center py-6 text-rose-400" id="reading-error">
                  <ShieldAlert className="w-8 h-8 mx-auto mb-2 opacity-80" />
                  <p className="text-sm font-mono">{errorStatus}</p>
                </div>
              )}

              {readingResponse && !loadingReading && (
                <div className="prose prose-invert max-w-none text-zinc-300" id="reading-outputs">
                  <div className="flex items-center gap-2 border-b border-amber-500/10 pb-3 mb-4">
                    <Eye className="w-5 h-5 text-amber-400" />
                    <span className="font-serif text-xs font-semibold uppercase tracking-widest text-amber-400">THE SAGE'S ALCHEMICAL SYNTHESIS</span>
                  </div>

                  {/* Markdown container */}
                  <div className="markdown-body font-serif text-sm leading-relaxed space-y-4">
                    <Markdown>{readingResponse}</Markdown>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
