const scoreMovie = (movie, intent) => {
    let score = 0;

    const genreMatches = intent.includeGenres.filter(g =>
        movie.genre_ids.includes(g)
    ).length;

    score += Math.min(genreMatches * 20, 40);

    if (intent.excludeGenres?.some(g => movie.genre_ids.includes(g))) {
        score -= 30;
    }

    if (
        intent.languages?.length &&
        intent.languages.includes(movie.original_language)
    ) {
        score += 10;
    }

    score += Math.min(movie.popularity / 10, 20);

    score += Math.min(movie.vote_average * 2, 15);

    score += Math.min(movie.vote_count / 500, 10);

    if (intent.era && movie.release_date) {
        const year = Number(movie.release_date.slice(0, 4));

        const eraRanges = {
            classic: [1950, 1970],
            old: [1971, 1990],
            mid: [1991, 2010],
            recent: [2011, 2018],
            new: [2019, 2100],
        };

        const [start, end] = eraRanges[intent.era] || [];
        if (year >= start && year <= end) score += 5;
    }

    return Math.max(score, 0);
};

const pickTopMovies = (movies, intent, limit = 20) => {
    return movies
        .map(movie => ({
            ...movie,
            score: scoreMovie(movie, intent),
        }))
        .sort((a, b) => b.score - a.score)
        .slice(0, limit);
};


export const fetchMovies = async (userIntent) => {
    const language = userIntent.languages?.[0] ?? "en";

    let gte = "";
    let lte = "";

    switch (userIntent.era) {
        case "classic":
            gte = "1950-01-01"; lte = "1970-12-31"; break;
        case "old":
            gte = "1971-01-01"; lte = "1990-12-31"; break;
        case "mid":
            gte = "1991-01-01"; lte = "2010-12-31"; break;
        case "recent":
            gte = "2011-01-01"; lte = "2018-12-31"; break;
        case "new":
            gte = "2019-01-01";
            lte = new Date().toISOString().split("T")[0];
            break;
    }

    const params = new URLSearchParams({
        include_adult: "false",
        include_video: "false",
        language,
        sort_by: "popularity.desc",
    });

    if (gte) params.set("release_date.gte", gte);
    if (lte) params.set("release_date.lte", lte);

    if (userIntent.languages?.length) {
        params.set("with_original_language", language);
    }

    params.set(
        "with_genres",
        userIntent.includeGenres?.length
            ? userIntent.includeGenres.join(",")
            : "18"
    );

    if (userIntent.excludeGenres?.length) {
        params.set("without_genres", userIntent.excludeGenres.join(","));
    }

    const headers = {
        Authorization: `Bearer ${import.meta.env.VITE_TMDB_ACCESS_KEY}`,
    };

    const normalize = (results) =>
        results.map(movie => ({
            id: movie.id,
            title: movie.title,
            genre_ids: movie.genre_ids,
            popularity: movie.popularity,
            vote_average: movie.vote_average,
            vote_count: movie.vote_count,
            release_date: movie.release_date,
            original_language: movie.original_language
        }));


    const firstRes = await fetch(
        `https://api.themoviedb.org/3/discover/movie?${params}&page=1`,
        { headers }
    );

    if (!firstRes.ok) {
        throw new Error(`TMDB error: ${firstRes.status}`);
    }

    const firstData = await firstRes.json();
    const totalPages = Math.min(firstData.total_pages, 5);

    let movies = normalize(firstData.results);

    for (let page = 2; page <= totalPages; page++) {
        const res = await fetch(
            `https://api.themoviedb.org/3/discover/movie?${params}&page=${page}`,
            { headers }
        );
        if (!res.ok) {
            throw new Error(`TMDB error on page ${page}`);
        }
        const data = await res.json();
        movies.push(...normalize(data.results));
    }
    const finalMoviesList = pickTopMovies(movies, userIntent, 20)
    movies = finalMoviesList.map(movie => {
        return { id: movie.id, genre_ids: movie.genre_ids, title: movie.title, score: movie.score, language: movie.original_language }
    })

    return movies;
};


