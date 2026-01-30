import { useState } from 'react'
import './App.css'
import { AuroraText } from './components/components/ui/aurora-text';
import { TextAnimate } from './components/components/ui/text-animate';
import { WordRotate } from "./components/components/ui/word-rotate"
import { ShimmerButton } from './components/components/ui/shimmer-button';
import { Input } from './components/components/ui/input';
import { getRecommendations } from './scripts/aiSentimentCall';
import { useMovie } from './context/moviesContext';
import { fetchMovies } from './scripts/tmdbMovieCall';
import { finalMovieRecommendation } from './scripts/aiMovieRecommendations';


function App() {
    const [userInput, setUserInput] = useState("")
    const { intent, movies, setIntent, setMovies } = useMovie();
    return (
        <div className='h-full flex justify-center items-center flex-col gap-2'>
            <h1 className="text-4xl font-bold tracking-tighter md:text-5xl lg:text-7xl">
                Lazey <AuroraText colors={["#FF0080", "#7928CA", "#0070F3", "#38bdf8"]}>Movies</AuroraText>
            </h1>
            <br />
            <TextAnimate className="text-2xl font-bold" animation="blurInUp" by="character" duration={3}>
                Watch Movie Based on
            </TextAnimate>
            <WordRotate className={'text-4xl font-extrabold text-[#7928CA]'} words={["Mood", "Taste", "Ambience"]} />
            <div className='flex justify-evenly items-center '>
                <Input placeholder="What's your Mood?" onChange={(e) => {
                    setUserInput(e.target.value)
                }} />
                <ShimmerButton onClick={async () => {
                    const userIntent = await getRecommendations(userInput);
                    setIntent(userIntent)
                    const movies = await fetchMovies(userIntent)
                    console.log(movies)
                    const selectedMovies = await finalMovieRecommendation(movies)
                    console.log(selectedMovies);
                    setMovies(selectedMovies)
                }}>Rock On!</ShimmerButton>
            </div>
            {intent &&
                <div>{intent.mood}</div>
            }
            <div className='overflow-x-scroll grid grid-cols-6 gap-4 border-red-700 mx-2 items-center justify-center w-screen'>

                {movies.map((movie, index) => {
                    return (
                        <div
                            key={index}
                            style={{ backgroundImage: `url(https://image.tmdb.org/t/p/original${movie.poster_path})` }}
                            className="mx-auto h-80 w-60 bg-cover bg-center bg-blend-overlay bg-gray-500"
                        >
                            <div className="text-white p-2 bg-black/50">
                                {movie.title}
                            </div>
                        </div>
                    )
                })}
            </div>
        </div>
    )
}
export default App
