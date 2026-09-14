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

function App() {
    const [userInput, setUserInput] = useState("")
    const { intent, movies, setIntent, setMovies } = useMovie();

    return (
        <div className="relative min-h-screen w-full bg-[#0a0a0c] text-white selection:bg-rose-500 selection:text-white overflow-x-hidden font-sans">
            
            {/* Ambient Animated Glassmorphic Orbs Background */}
            <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
                <div className="absolute -top-20 -left-20 w-[30rem] h-[30rem] bg-rose-600/30 rounded-full blur-[120px] animate-pulse" style={{ animationDuration: '8s' }} />
                <div className="absolute top-10 -right-20 w-[35rem] h-[35rem] bg-orange-500/25 rounded-full blur-[140px] animate-pulse" style={{ animationDuration: '10s' }} />
                <div className="absolute top-[40%] left-[30%] -translate-x-1/2 -translate-y-1/2 w-[28rem] h-[28rem] bg-red-600/20 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '12s' }} />
                <div className="absolute -bottom-20 right-10 w-[32rem] h-[32rem] bg-pink-600/25 rounded-full blur-[130px] animate-pulse" style={{ animationDuration: '9s' }} />
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#0a0a0c]/40 to-[#0a0a0c]/90" />
            </div>

            {/* Main Interactive Glass Container */}
            <main className="relative z-10 flex min-h-screen flex-col items-center justify-start px-4 py-12 gap-6 max-w-7xl mx-auto">
                
                {/* Header Title */}
                <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight text-center drop-shadow-md">
                    Lazey <AuroraText colors={["#f97316", "#ef4444", "#ec4899", "#f43f5e"]}>Movies</AuroraText>
                </h1>

                {/* Animated Subtitle */}
                <TextAnimate className="text-lg sm:text-xl md:text-2xl font-medium text-zinc-300 text-center" animation="blurInUp" by="character" once={true} duration={1.5}>
                    Watch Movie Based on
                </TextAnimate>

                {/* Rotating Mood Words */}
                <WordRotate 
                    className="text-3xl sm:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-rose-500 to-pink-500 drop-shadow-sm" 
                    words={["Mood", "Taste", "Ambience"]} 
                />

                {/* Glassmorphic Input Box */}
                <div className="w-full max-w-2xl px-2 mt-2">
                    <Input 
                        className="w-full h-14 text-lg bg-zinc-900/50 backdrop-blur-md border border-white/10 rounded-2xl px-6 text-white placeholder-zinc-400 focus:outline-none focus:border-rose-500 focus:ring-2 focus:ring-rose-500/20 transition-all shadow-xl" 
                        placeholder="What's your Mood?" 
                        onChange={(e) => setUserInput(e.target.value)} 
                    />
                </div>

                {/* Recommendations Trigger Button */}
                <div className="mt-2">
                    <RainbowButton
                        variant="default"
                        className="shadow-lg shadow-rose-500/20 hover:shadow-rose-500/40 transition-shadow"
                        onClick={async () => {
                            const userIntent = await getRecommendations(userInput);
                            setIntent(userIntent);
                            const movies = await fetchMovies(userIntent);
                            const selectedMovies = await finalMovieRecommendation(movies);
                            setMovies(selectedMovies);
                        }}
                    >
                        Get Recommendations
                    </RainbowButton>
                </div>

                {/* Dynamic Intent Message Banner */}
                {intent && (
                    <div className="mt-4 p-4 max-w-2xl w-full text-center bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-xl shadow-2xl text-zinc-200">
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

                {/* Horizontally Scrollable Movie Cards Container */}
                {movies && movies.length > 0 && (
                    <div className="w-full mt-6 p-4 bg-white/[0.02] backdrop-blur-2xl border border-white/10 rounded-3xl shadow-2xl">
                        <div className="flex gap-6 overflow-x-auto pb-4 pt-2 px-2 snap-x snap-mandatory scrollbar-thin scrollbar-thumb-rose-500/30 scrollbar-track-transparent">
                            {movies.map((movie, index) => (
                                <div key={index} className="snap-start flex-shrink-0">
                                    <MovieCard movie={movie} index={index} />
                                </div>
                            ))}
                        </div>
                    </div>
                )}
            </main>
        </div>
    )
}

export default App;
