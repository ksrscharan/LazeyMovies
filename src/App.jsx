import { useState } from 'react'
import './App.css'
import { AuroraText } from './components/components/ui/aurora-text';
import { TextAnimate } from './components/components/ui/text-animate';
import { WordRotate } from "./components/components/ui/word-rotate"
import { Input } from './components/components/ui/input';
import { getRecommendations } from './scripts/aiSentimentCall';
import { useMovie } from './context/moviesContext';
import { fetchMovies } from './scripts/tmdbMovieCall';
import { finalMovieRecommendation } from './scripts/aiMovieRecommendations';
import { RainbowButton } from './components/components/ui/rainbow-button';
import MovieCard from './components/MovieCard';
import { Loader2, AlertCircle, Film } from 'lucide-react';

// Custom Glassmorphic Skeleton Card Component
const MovieCardSkeleton = () => (
    <div className="w-[280px] h-[480px] bg-zinc-900/40 backdrop-blur-md border border-white/10 rounded-2xl p-4 flex flex-col gap-4 animate-pulse">
        {/* Poster Skeleton */}
        <div className="w-full aspect-[2/3] bg-zinc-800/60 rounded-xl" />
        
        {/* Title Skeleton */}
        <div className="h-5 bg-zinc-800/60 rounded-md w-3/4" />
        
        {/* Subtitle / Year Skeleton */}
        <div className="h-3 bg-zinc-800/40 rounded-md w-1/4" />
        
        {/* Overview Lines */}
        <div className="space-y-2 py-2">
            <div className="h-3 bg-zinc-800/40 rounded-md w-full" />
            <div className="h-3 bg-zinc-800/40 rounded-md w-5/6" />
        </div>
        
        {/* Footer Skeleton */}
        <div className="mt-auto pt-3 border-t border-white/5 flex justify-between items-center">
            <div className="h-6 bg-zinc-800/60 rounded-md w-16" />
            <div className="h-7 bg-zinc-800/60 rounded-lg w-20" />
        </div>
    </div>
);

function App() {
    const [userInput, setUserInput] = useState("")
    const [isLoading, setIsLoading] = useState(false)
    const [error, setError] = useState(null)
    const { intent, movies, setIntent, setMovies } = useMovie();

    const handleGetRecommendations = async () => {
        if (!userInput.trim()) {
            setError("Please enter your mood or how you're feeling first!");
            return;
        }

        setIsLoading(true);
        setError(null);

        try {
            // 1. Get AI Sentiment / Mood Intent
            const userIntent = await getRecommendations(userInput);
            if (!userIntent) throw new Error("Could not determine mood intent.");
            setIntent(userIntent);

            // 2. Fetch Initial TMDB Candidates
            const fetchedMovies = await fetchMovies(userIntent);
            if (!fetchedMovies || fetchedMovies.length === 0) {
                throw new Error("No matching movies found for this mood.");
            }

            // 3. Process Final Movie Recommendations
            const selectedMovies = await finalMovieRecommendation(fetchedMovies);
            if (!selectedMovies || selectedMovies.length === 0) {
                throw new Error("Failed to load details for recommendations.");
            }

            setMovies(selectedMovies);
        } catch (err) {
            console.error("Recommendation Pipeline Error:", err);
            setError(err.message || "Something went wrong while fetching recommendations. Please try again!");
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="relative min-h-screen w-full bg-[#0a0a0c] text-white selection:bg-rose-500 selection:text-white overflow-x-hidden font-sans">

            {/* Ambient Background Glows */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute -top-20 -left-20 w-[30rem] h-[30rem] bg-rose-600/30 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute top-10 -right-20 w-[35rem] h-[35rem] bg-orange-500/25 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '10s' }} />
                <div className="absolute top-[40%] left-[30%] -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] bg-red-600/20 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '12s' }} />
                <div className="absolute -bottom-20 right-10 w-[32rem] h-[32rem] bg-pink-600/25 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '9s' }} />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0c]/40 to-[#0a0a0c]/90" />
            </div>

            <main className="relative z-10 flex min-h-screen flex-col items-center justify-start px-4 py-12 max-w-7xl mx-auto">

                {/* Hero Header */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-center drop-shadow-md mt-5">
                    Lazey <AuroraText colors={["#f97316", "#ef4444", "#ec4899", "#f43f5e"]}>Movies</AuroraText>
                </h1>

                {/* Animated Tagline */}
                <div className="flex flex-wrap justify-center items-center gap-x-3 gap-y-1 mb-8 text-center mt-2">
                    <TextAnimate
                        className="text-2xl sm:text-3xl md:text-5xl font-medium text-zinc-300"
                        animation="blurInUp"
                        by="character"
                        once={true}
                        duration={1.5}
                    >
                        Watch Movies Based on
                    </TextAnimate>

                    <WordRotate
                        className="text-2xl sm:text-3xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-500 to-pink-500 drop-shadow-sm"
                        words={["Mood", "Taste", "Ambience"]}
                    />
                </div>

                {/* Input Search Field */}
                <div className="w-full max-w-2xl px-2 mt-2">
                    <Input
                        className="outline-none w-full h-14 text-lg bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-2xl px-6 text-white placeholder-zinc-400 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition-all shadow-xl"
                        placeholder="What's your Mood?"
                        value={userInput}
                        disabled={isLoading}
                        onChange={(e) => {
                            setUserInput(e.target.value);
                            if (error) setError(null);
                        }}
                        onKeyDown={(e) => {
                            if (e.key === 'Enter' && !isLoading) handleGetRecommendations();
                        }}
                    />
                </div>

                {/* Submit Button with Loading State */}
                <div className="mt-4">
                    <RainbowButton
                        variant="default"
                        disabled={isLoading}
                        className="shadow-lg shadow-rose-500/20 hover:shadow-rose-500/40 transition-shadow text-xl font-extrabold text-zinc-300 disabled:opacity-50 disabled:cursor-not-allowed"
                        onClick={handleGetRecommendations}
                    >
                        {isLoading ? (
                            <span className="flex items-center gap-2">
                                <Loader2 className="w-5 h-5 animate-spin text-rose-400" />
                                Analyzing Mood...
                            </span>
                        ) : (
                            "Get Recommendations"
                        )}
                    </RainbowButton>
                </div>

                {/* Error Alert Banner */}
                {error && (
                    <div className="mt-6 p-4 max-w-xl w-full bg-rose-950/40 backdrop-blur-xl border border-rose-500/30 rounded-2xl shadow-xl flex items-center gap-3 text-rose-200 animate-in fade-in slide-in-from-top-2">
                        <AlertCircle className="w-6 h-6 text-rose-400 flex-shrink-0" />
                        <span className="text-sm sm:text-base font-medium">{error}</span>
                    </div>
                )}

                {/* Dynamic Intent Phrase */}
                {!isLoading && intent && !error && (
                    <div className="mt-6 p-4 max-w-2xl w-full text-center bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-2xl shadow-2xl text-zinc-200">
                        {intent.mood === "happy" && <TextAnimate animation='blurInUp'>Since you’re riding a high, let’s keep that momentum rolling with these feel-good hits</TextAnimate>}
                        {intent.mood === "sad" && <TextAnimate animation='blurInUp'>If the world feels a little heavy right now, grab a blanket and lean into these stories:</TextAnimate>}
                        {intent.mood === "melanchonic" && <TextAnimate animation='blurInUp'>For those moments when you just want to sit with your thoughts and a beautiful soundtrack, try these:</TextAnimate>}
                        {intent.mood === "angry" && <TextAnimate animation='blurInUp'>If you’ve got some steam to blow off, these high-intensity, vengeance-fueled picks are for you:</TextAnimate>}
                        {intent.mood === "romantic" && <TextAnimate animation='blurInUp'>When love is the only thing on the menu, these cinematic heart-stoppers are essential viewing:</TextAnimate>}
                        {intent.mood === "anxious" && <TextAnimate animation='blurInUp'>If your mind is racing, find some ground with these steady, comforting, and immersive escapes:</TextAnimate>}
                        {intent.mood === "motivated" && <TextAnimate animation='blurInUp'>You're in the zone and ready to conquer; let these powerhouse films fuel your internal fire:</TextAnimate>}
                        {intent.mood === "numb" && <TextAnimate animation='blurInUp'>When you’re feeling disconnected and just need something to stir the soul, give these a watch:</TextAnimate>}
                    </div>
                )}

                {/* Skeleton Loader Row */}
                {isLoading && (
                    <div className="w-full mt-8 p-4 bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
                        <div className="flex gap-6 overflow-x-hidden pb-4 pt-2 px-2">
                            {[1, 2, 3, 4, 5].map((key) => (
                                <div key={key} className="flex-shrink-0">
                                    <MovieCardSkeleton />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Loaded Movie Cards Carousel */}
                {!isLoading && movies && movies.length > 0 && (
                    <div className="w-full mt-8 p-4 bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
                        <div className="flex gap-6 overflow-x-auto pb-4 pt-2 px-2 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-rose-500/30 scrollbar-track-transparent">
                            {movies.map((movie, index) => (
                                <div key={movie.id || index} className="snap-start flex-shrink-0">
                                    <MovieCard movie={movie} index={index} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* Empty State / Prompt Guard */}
                {!isLoading && !error && (!movies || movies.length === 0) && (
                    <div className="mt-16 text-center text-zinc-500 flex flex-col items-center gap-3">
                        <Film className="w-12 h-12 stroke-[1.5] text-zinc-600 animate-bounce" />
                        <p className="text-base font-medium">Type how you're feeling above and hit recommendation!</p>
                    </div>
                )}
            </main>
        </div>
    )
}

export default App;