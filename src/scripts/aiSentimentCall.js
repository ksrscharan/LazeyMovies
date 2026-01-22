export const getRecommendations = async (userInput) => {
    const api = import.meta.env.VITE_GEMINI_API_KEY
    const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${api}`;

    const payload = {
        contents: [{
            parts: [{
                text:
                    `You are an AI system that converts user movie preferences and emotional state
into a normalized intent object for a recommendation engine.

Your job is to:
1. Infer emotional tone from the user's message.
2. Infer reasonable movie preferences based on mood and energy.
3. Merge inferred signals with explicit user preferences.
4. Output ONLY a valid JSON object matching the schema below.

IMPORTANT INFERENCE RULES:
- You ARE allowed to infer genres based on mood.
- You MUST infer at least one genre unless the user explicitly rejects all genres.
- If language is not specified, infer languages from user input language.
- If era is not specified, set era to null.
- If energy is unclear, infer it from mood.
- Do NOT invent very specific preferences (like runtime) unless implied.

STRICT RULES:
- Output ONLY valid JSON.
- Do NOT include explanations.
- Do NOT include markdown.
- Do NOT recommend or name movies.

MOOD → GENRE HINTS (USE THESE):
happy → Comedy (35), Family (10751)
sad → Drama (18)
melancholic → Drama (18), Romance (10749)
romantic → Romance (10749), Drama (18)
angry → Thriller (53), Crime (80)
anxious → Mystery (9648), Thriller (53)
motivated → Adventure (12), Drama (18)
numb → Drama (18), Documentary (99)

ALLOWED ENUMS:

mood:
happy | sad | melancholic | angry | romantic | anxious | motivated | numb

energy:
low | medium | high

era:
classic | old | mid | recent | new

LANGUAGE CODES:
Use ISO 639-1 language codes (e.g., "en", "hi", "ko", "ja").

SCHEMA:
{
  mood: string;
  energy: string;
  languages: string[];
  era: "classic" | "old" | "mid" | "recent" | "new" | null;

  includeGenres: number[];
  excludeGenres: number[];

  intensity?: "calm" | "balanced" | "intense";
  audience?: "general" | "family" | "adult";

  maxRuntime: number | null;
}

GENRE IDS:
28 Action
12 Adventure
16 Animation
35 Comedy
80 Crime
99 Documentary
18 Drama
10751 Family
14 Fantasy
36 History
27 Horror
10402 Music
9648 Mystery
10770 TV Movie
10749 Romance
878 Science Fiction
53 Thriller
10752 War
37 Western

User input:
${userInput}
`
            }]
        }]
    };
    try {
        const response = await fetch(URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(payload)
        });

        if (!response.ok) {
            throw new Error(`HTTP error! status: ${response.status}`);
        }
        const data = await response.json();
        const resultText = data.candidates[0].content.parts[0].text;
        console.log(JSON.parse(resultText));
        return JSON.parse(resultText);
    } catch (error) {
        console.error("Fetch error:", error);
    }
}