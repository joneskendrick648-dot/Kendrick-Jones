import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // Initialize Gemini
  const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      }
    }
  });

  // API Route for Esoteric daily reading calculation
  app.post("/api/reading", async (req, res) => {
    try {
      const { birthCardName, drawnCardName, planetaryPeriod, customQuestion } = req.body;

      if (!birthCardName || !drawnCardName) {
        return res.status(400).json({ error: "Missing required fields" });
      }

      const prompt = `
You are a master of esoteric Cardology, an ancient systems sage versed in the teachings of the Magi, Thoth, and alchemical transformation.
A seeker has come to you for a daily alchemical alignment.

Seeker Details:
- Birth Card: ${birthCardName}
- Card Drawn Today: ${drawnCardName}
- Current Planetary Period: ${planetaryPeriod || 'Unknown'} (Each planetary period is 52 days long. For example: Mercury, Venus, Mars, Jupiter, Saturn, Uranus, Neptune).
- Seeker's Specific Focus/Question: "${customQuestion || 'General daily guidance'}"

Your assignment:
Using the rules of *Esoteric Cardology* and the *Master Codex* (compiled for the Master Initiate), formulate a personalized reading.

Guidelines:
1. Ground the reading in the specific elements of the custom card's suit alchemical stage:
   - Spades: Nigredo (Deconstruction). Realm of the Mind, intellect, labor. Winter. Saturn/Uranus.
   - Hearts: Albedo (Purification). Realm of Soul, emotions, relationships. Spring. Venus/Neptune.
   - Clubs: Citrinitas (Awakening). Realm of Will, communication, knowledge. Summer. Mars/Mercury/Earth.
   - Diamonds: Rubedo (Manifestation). Realm of Material, wealth, values. Autumn. Jupiter.
2. Ground the reading in the card's Sephirothic Numerology (Ace for Monad/Kether, Two for Dyad/Chokmah, Three for Triad/Binah, Four for Tetrad/Chesed, Five for Pentagram/Geburah, Six for Hexagram/Tiphareth, Seven for Heptagram/Netzach, Eight for Octagon/Hod, Nine for Enneagram/Yesod, Ten for Decad/Malkuth) or Court Seal (Jack for Mercury, Queen for Moon/Venus, King for Sun/Saturn).
3. Synthesize the interaction between their permanent Birth Card (their cosmic identity) and today's drawn card (their current alchemical catalyst), colored by the current Planetary Period.
4. Keep the tone highly polished, mystical, supportive, and dignified. Avoid cliché, commercial tarot/psychic jargon; speak in terms of vibrational frequencies, cosmic alignments, alchemical rhythms, and deep self-knowledge.
5. Present your final reading as a nicely formatted markdown block, structured into these sections:
   - **The Alchemical Alignment**: A synthesis of the current catalyst (drawn card) reacting with their Birth Card.
   - **The Planetary Current**: Reading the current planetary period's energetic flow.
   - **Grimoire Sanctuary**: A single actionable piece of alchemical advice or a ritual prompt.
`;

      const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: prompt,
        config: {
          systemInstruction: "You are the Sage of the Master Codex. You deliver deep, authentic, high-value esoteric cardology readings.",
        },
      });

      res.json({ reading: response.text });
    } catch (err: any) {
      console.error("Gemini API Error:", err);
      res.status(500).json({ error: err.message || "Failed to generate daily grimoire reading" });
    }
  });

  // Vite middleware for development
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
