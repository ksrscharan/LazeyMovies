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


function App() {
    const [userInput, setUserInput] = useState("")
    const { intent, movies, setIntent, setMovies } = useMovie();
    
    return (
        <>
            <div className='absolute left-auto h-screen w-screen flex justify-center items-center flex-col gap-2 overflow-hidden'>
                <h1 className="text-4xl xs:text-3xl font-bold tracking-tighter md:text-5xl lg:text-7xl">
                    Lazey <AuroraText colors={["#3b82f6", "#91a6c7", "#0950c2", "#143a77"]}>Movies</AuroraText>
                </h1>
                <TextAnimate className="text-2xl xs:text-md sm:text-md font-bold" animation="blurInUp" by="character" once='true' duration={3}>
                    Watch Movie Based on
                </TextAnimate>
                <WordRotate className='text-4xl xs:text-2xl font-extrabold text-[#3b82f6] c-grad mix-blend-color-burn' words={["Mood", "Taste", "Ambience"]} />
                <Input className="sm:w-screen lg:w-4xl border-2 border-[#3b82f6] placeholder-[#3b82f6]" placeholder="What's your Mood?" onChange={(e) => {
                    setUserInput(e.target.value)
                }} />
                <RainbowButton
                    variant="default"
                    onClick={async () => {
                        const userIntent = await getRecommendations(userInput);
                        setIntent(userIntent)
                        const movies = await fetchMovies(userIntent)
                        const selectedMovies = await finalMovieRecommendation(movies)
                        setMovies(selectedMovies)
                    }}
                >Get Recommendations</RainbowButton>
                {intent &&
                    <>
                        {intent.mood === "happy" && <TextAnimate animation='blurInUp'>
                            {"Since you’re riding a high, let’s keep that momentum rolling with these feel-good hits"}
                        </TextAnimate>}
                        {intent.mood === "sad" && <TextAnimate animation='blurInUp'>
                            {"If the world feels a little heavy right now, grab a blanket and lean into these stories:"}

                        </TextAnimate>}
                        {intent.mood === "melanchonic" && <TextAnimate animation='blurInUp'>
                            {"For those moments when you just want to sit with your thoughts and a beautiful soundtrack, try these:"}

                        </TextAnimate>}
                        {intent.mood === "angry" && <TextAnimate animation='blurInUp'>
                            {"If you’ve got some steam to blow off, these high-intensity, vengeance-fueled picks are for you:"}

                        </TextAnimate>}
                        {intent.mood === "romantic" && <TextAnimate animation='blurInUp'>
                            {"When love is the only thing on the menu, these cinematic heart-stoppers are essential viewing:"}

                        </TextAnimate>}
                        {intent.mood === "anxious" && <TextAnimate animation='blurInUp'>
                            {"If your mind is racing, find some ground with these steady, comforting, and immersive escapes:"}

                        </TextAnimate>}
                        {intent.mood === "motivated" && <TextAnimate animation='blurInUp'>
                            {"You're in the zone and ready to conquer; let these powerhouse films fuel your internal fire:"}

                        </TextAnimate>}
                        {intent.mood === "numb" && <TextAnimate animation='blurInUp'>
                            {"When you’re feeling disconnected and just need something to stir the soul, give these a watch:"}

                        </TextAnimate>}
                    </>
                }
                <div
                    className='w-screen lg:h-95 md:h-80 md:grid-cols-2 xs:h-140 snap-y snap-mandatory overflow-x-hidden backdrop-blur-sm grid lg:grid-cols-3 xl:grid-cols-6 xs:grid-cols-1 gap-1.25 border-x-2 border-x-gray-200'>
                    {movies.map((movie, index) => {
                        return (
                            <div className='flex flex-col items-center justify-center'>
                                <div
                                    key={index}
                                    style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.poster_path})` }}
                                    className="relative snap-start mx-auto overflow-x-hidden md:h-80 md:w-60 lg:h-80 xs:h-100 xl:w-60 xs:w-[80%] bg-cover bg-center bg-blend-overlay bg-gray-500"

                                >
                                    <div className="text-white p-2 bg-black/50">
                                        {movie.original_title} {movie.title !== movie.original_title && `(${movie.title})`}
                                    </div>
                                    <div className='absolute bottom-0 text-white p-2 bg-black/50'>
                                        {Math.round(movie.vote_average * 10) / 10}/10
                                    </div>
                                </div>
                                <RainbowButton
                                    className="w-60 sm:w-[80%] my-0.5 mx-auto text-white"
                                    onClick={() => {
                                        window.open(`https://www.imdb.com/title/${movie.imdb_id}/`)
                                    }}
                                >Check on IMDb</RainbowButton>
                            </div>
                        )
                    })}
                </div>
            </div>
            <div className='absolute bg-gray-300/70 h-screen w-screen z-[-1] overflow-hidden'>
                <div className='bg-blue-500 blur-3xl absolute top-5 left-5 solid w-150 h-150 rounded-full transition-colors animate-color-change z-[-100]'></div>
                <div className='bg-blue-500 blur-3xl absolute top-50 left-70 solid w-30 h-70 rounded-full transition-colors animate-color-change z-[-100]'></div>
                <div className='bg-blue-500 blur-3xl absolute top-0 right-0 solid w-100 h-150 rounded-full transition-colors animate-color-change z-[-100]'></div>
                <div className='bg-blue-500 blur-3xl absolute bottom-0 right-[50%] solid w-50 h-75 rounded-full transition-colors animate-color-change z-[-100]'></div>
            </div>
        </>
    )
}
export default App
