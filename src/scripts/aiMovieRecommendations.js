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