export const finalMovieRecommendation = async (movies) => {
    // Return early if movies array is empty or missing
    if (!movies || movies.length === 0) return [];

    const finalMoviesList = [];
    const TMDB_URL = "https://api.themoviedb.org/3/movie";
    const headers = {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_KEY}`,
    };
    const maxMovies = Math.min(movies.length, 5);
    try {
        for (let i = 0; i < maxMovies; i++) {
            if (!movies[i]?.id) continue;
            const movieRes = await fetch(`${TMDB_URL}/${movies[i].id}?language=en-US`,
                { headers }
            );
            const movieData = await movieRes.json();
            console.log(movieData);
            finalMoviesList.push(movieData);
        }
    } catch (e) {
        console.log(e);
    }
    return finalMoviesList;
}