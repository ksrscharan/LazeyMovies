// export const finalMovieRecommendation = async (intent, movies) => {
//     const api = import.meta.env.VITE_GEMINI_API_KEY
//     const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${api}`;

//     const aiSubmitSchema = {
//         intent: intent,
//         movies: movies
//     }
//     const prompt = `
//     You are an AI system responsible ONLY for selecting the best movie
// from a provided list of candidate movies.

// You are given:
// 1. A normalized user intent object.
// 2. A list of candidate movies with IDs and metadata.

// YOUR TASK:
// - Select exactly ONE movie that best matches the intent.

// STRICT RULES:
// - You MUST choose a movie ONLY from the provided list.
// - You MUST return ONLY a valid JSON object.
// - Do NOT include explanations.
// - Do NOT include markdown.
// - Do NOT modify movie data.
// - Do NOT invent movies or IDs.
// - If multiple movies are suitable, prefer the one that best matches
//   mood and energy.

// OUTPUT FORMAT (EXACT):
// {
//   "selectedMovieId": number
// }

// INPUT: ${JSON.stringify(aiSubmitSchema, null, 2)}`

//     const payload = {
//         contents: [{
//             parts: [{
//                 text: prompt
//             }]
//         }]
//     };

//     try {
//         const response = await fetch(URL, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//             body: JSON.stringify(payload)
//         });

//         if (!response.ok) {
//             throw new Error(`HTTP error! status: ${response.status}`);
//         }
//         const data = await response.json();
//         const resultText = data.candidates[0].content.parts[0].text;
//         console.log(JSON.parse(resultText));
//         return JSON.parse(resultText);
//     } catch (error) {
//         console.error("Fetch error:", error);
//     }


// }

export const finalMovieRecommendation = async (movies) => {
    const finalMoviesList = []
    const TMDB_URL = "https://api.themoviedb.org/3/movie"
    const headers = {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_KEY}`,
    };
    const maxMovies = movies.length > 5 ? 5 : movies.length

    try {
        for (let i = 0; i <= maxMovies; i++) {
            const movieRes = await fetch(`${TMDB_URL}/${movies[i].id}?language=en-US`,
                { headers }
            )
            const movieData = await movieRes.json();
            console.log(movieData);
            finalMoviesList.push(movieData)
        }
    } catch (e) {
        console.log(e);

    }
    if (finalMoviesList.length > 0) {
        return finalMoviesList;
    }
}