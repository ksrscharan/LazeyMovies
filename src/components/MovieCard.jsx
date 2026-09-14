function MovieCard({ movie, index }) {
    const releaseYear = movie.release_date ? movie.release_date.split('-')[0] : 'N/A';
    const imdbScore = movie.vote_average ? Math.round(movie.vote_average * 10) / 10 : 'N/A';

    return (
        <div className="w-[280px] bg-zinc-900/60 backdrop-blur-md border border-white/10 rounded-2xl overflow-hidden shadow-xl hover:border-rose-500/50 hover:shadow-rose-500/10 transition-all duration-300 flex flex-col group">

            {/* Poster Image - Standard 2:3 Movie Aspect Ratio */}
            <div className="relative w-full aspect-[2/3] bg-zinc-950 overflow-hidden">
                <img
                    src={movie.poster_path ? `https://image.tmdb.org/t/p/w500${movie.poster_path}` : 'https://via.placeholder.com/500x750?text=No+Poster'}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    alt={movie.title}
                />

                {/* Ranking Badge */}
                <div className="absolute top-3 right-3 bg-black/60 backdrop-blur-md border border-white/20 text-white font-black px-2.5 py-1 rounded-lg text-sm shadow-md">
                    #{index + 1}
                </div>
            </div>

            {/* Content Details */}
            <div className="p-4 flex flex-col flex-1 justify-between gap-3">

                {/* Title & Release Year */}
                <div>
                    <a
                        href={movie.imdb_id ? `https://www.imdb.com/title/${movie.imdb_id}/` : '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-white font-bold text-lg leading-snug line-clamp-1 group-hover:text-rose-400 transition-colors"
                    >
                        {movie.title}
                    </a>
                    <span className="text-zinc-400 text-xs font-medium block mt-0.5">
                        {releaseYear}
                    </span>
                </div>

                {/* Overview / Synopsis */}
                <p className="text-zinc-300 text-xs leading-relaxed line-clamp-3">
                    {movie.overview || "No description available."}
                </p>

                {/* IMDB Rating Footer */}
                <div className="pt-2 border-t border-white/10 flex items-center justify-between mt-auto">
                    <div className="flex flex-col">
                        <span className="text-[10px] uppercase font-bold tracking-wider text-amber-500">
                            IMDb Rating
                        </span>
                        <div className="flex items-center gap-1 mt-0.5">
                            <svg className="w-5 h-5 fill-amber-400" viewBox="0 0 24 24">
                                <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                            <span className="text-lg font-extrabold text-white">
                                {imdbScore}
                            </span>
                        </div>
                    </div>

                    <a
                        href={movie.imdb_id ? `https://www.imdb.com/title/${movie.imdb_id}/` : '#'}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-rose-400 hover:text-rose-300 bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 px-3 py-1.5 rounded-lg transition-colors"
                    >
                        View IMDb
                    </a>
                </div>
            </div>
        </div>
    );
};

export default MovieCard