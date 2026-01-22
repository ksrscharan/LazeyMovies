import { useState } from 'react'
import './App.css'
import { AuroraText } from './components/components/ui/aurora-text';
import { TextAnimate } from './components/components/ui/text-animate';
import { WordRotate } from "./components/components/ui/word-rotate"
import { ShimmerButton } from './components/components/ui/shimmer-button';
import { Input } from './components/components/ui/input';
import { getRecommendations } from './scripts/aiSentimentCall';
import { MovieProvider, useMovie } from './context/moviesContext';
import { fetchMovies } from './scripts/tmdbMovieCall';
import { finalMovieRecommendation } from './scripts/aiMovieRecommendations';


function App() {
    const [userInput, setUserInput] = useState("")
    const [arr, setArr] = useState([
        {
            "adult": false,
            "backdrop_path": "/AaV1YIdWKnjAIAOe8UUKBFm327v.jpg",
            "belongs_to_collection": {
                "id": 531330,
                "name": "Top Gun Collection",
                "poster_path": "/wtpIx0Gsra1IGHH8af5kNK90Xy8.jpg",
                "backdrop_path": "/9MGm0XT04ob99MyGQfMT7I8y3UE.jpg"
            },
            "budget": 170000000,
            "genres": [
                {
                    "id": 28,
                    "name": "Action"
                },
                {
                    "id": 18,
                    "name": "Drama"
                }
            ],
            "homepage": "https://www.topgunmovie.com",
            "id": 361743,
            "imdb_id": "tt1745960",
            "origin_country": [
                "US"
            ],
            "original_language": "en",
            "original_title": "Top Gun: Maverick",
            "overview": "After more than thirty years of service as one of the Navy’s top aviators, and dodging the advancement in rank that would ground him, Pete “Maverick” Mitchell finds himself training a detachment of TOP GUN graduates for a specialized mission the likes of which no living pilot has ever seen.",
            "popularity": 18.6437,
            "poster_path": "/62HCnUTziyWcpDaBO2i1DX17ljH.jpg",
            "production_companies": [
                {
                    "id": 82819,
                    "logo_path": "/gXfFl9pRPaoaq14jybEn1pHeldr.png",
                    "name": "Skydance Media",
                    "origin_country": "US"
                },
                {
                    "id": 10288,
                    "logo_path": "/Aszf09kIVXR6cwG9lwjZIawbYVS.png",
                    "name": "Don Simpson/Jerry Bruckheimer Films",
                    "origin_country": "US"
                },
                {
                    "id": 4,
                    "logo_path": "/jay6WcMgagAklUt7i9Euwj1pzTF.png",
                    "name": "Paramount Pictures",
                    "origin_country": "US"
                }
            ],
            "production_countries": [
                {
                    "iso_3166_1": "US",
                    "name": "United States of America"
                }
            ],
            "release_date": "2022-05-21",
            "revenue": 1488732821,
            "runtime": 131,
            "spoken_languages": [
                {
                    "english_name": "English",
                    "iso_639_1": "en",
                    "name": "English"
                }
            ],
            "status": "Released",
            "tagline": "Feel the need... The need for speed.",
            "title": "Top Gun: Maverick",
            "video": false,
            "vote_average": 8.158,
            "vote_count": 10499
        },
        {
            "adult": false,
            "backdrop_path": "/2WgieNR1tGHlpJUsolbVzbUbE1O.jpg",
            "belongs_to_collection": null,
            "budget": 100000000,
            "genres": [
                {
                    "id": 10752,
                    "name": "War"
                },
                {
                    "id": 36,
                    "name": "History"
                },
                {
                    "id": 18,
                    "name": "Drama"
                },
                {
                    "id": 28,
                    "name": "Action"
                }
            ],
            "homepage": "https://www.1917.movie/",
            "id": 530915,
            "imdb_id": "tt8579674",
            "origin_country": [
                "US"
            ],
            "original_language": "en",
            "original_title": "1917",
            "overview": "At the height of the First World War, two young British soldiers must cross enemy territory and deliver a message that will stop a deadly attack on hundreds of soldiers.",
            "popularity": 10.2647,
            "poster_path": "/iZf0KyrE25z1sage4SYFLCCrMi9.jpg",
            "production_companies": [
                {
                    "id": 7,
                    "logo_path": "/vru2SssLX3FPhnKZGtYw00pVIS9.png",
                    "name": "DreamWorks Pictures",
                    "origin_country": "US"
                },
                {
                    "id": 7294,
                    "logo_path": "/kK4PRgceWp9KNrycD8xx8seWxYU.png",
                    "name": "Reliance Entertainment",
                    "origin_country": "IN"
                },
                {
                    "id": 114732,
                    "logo_path": "/tNCbisMxO5mX2X2bOQxHHQZVYnT.png",
                    "name": "New Republic Pictures",
                    "origin_country": "US"
                },
                {
                    "id": 1522,
                    "logo_path": "/8uaoEVgNxFH0R94O53gUiByahVr.png",
                    "name": "Neal Street Productions",
                    "origin_country": "GB"
                },
                {
                    "id": 103476,
                    "logo_path": "/1Wj9FXynetoCaNxUoBRvKxcKDsB.png",
                    "name": "Mogambo Films",
                    "origin_country": "ES"
                }
            ],
            "production_countries": [
                {
                    "iso_3166_1": "IN",
                    "name": "India"
                },
                {
                    "iso_3166_1": "ES",
                    "name": "Spain"
                },
                {
                    "iso_3166_1": "GB",
                    "name": "United Kingdom"
                },
                {
                    "iso_3166_1": "US",
                    "name": "United States of America"
                }
            ],
            "release_date": "2019-12-25",
            "revenue": 446064352,
            "runtime": 119,
            "spoken_languages": [
                {
                    "english_name": "English",
                    "iso_639_1": "en",
                    "name": "English"
                },
                {
                    "english_name": "French",
                    "iso_639_1": "fr",
                    "name": "Français"
                },
                {
                    "english_name": "German",
                    "iso_639_1": "de",
                    "name": "Deutsch"
                }
            ],
            "status": "Released",
            "tagline": "Time is the enemy.",
            "title": "1917",
            "video": false,
            "vote_average": 8,
            "vote_count": 13228
        },
        {
            "adult": false,
            "backdrop_path": "/2vq5GTJOahE03mNYZGxIynlHcWr.jpg",
            "belongs_to_collection": null,
            "budget": 97600000,
            "genres": [
                {
                    "id": 18,
                    "name": "Drama"
                },
                {
                    "id": 28,
                    "name": "Action"
                },
                {
                    "id": 36,
                    "name": "History"
                }
            ],
            "homepage": "https://www.20thcenturystudios.com/movies/ford-v-ferrari",
            "id": 359724,
            "imdb_id": "tt1950186",
            "origin_country": [
                "US"
            ],
            "original_language": "en",
            "original_title": "Ford v Ferrari",
            "overview": "American car designer Carroll Shelby and the British-born driver Ken Miles work together to battle corporate interference, the laws of physics, and their own personal demons to build a revolutionary race car for Ford Motor Company and take on the dominating race cars of Enzo Ferrari at the 24 Hours of Le Mans in France in 1966.",
            "popularity": 9.392,
            "poster_path": "/dR1Ju50iudrOh3YgfwkAU1g2HZe.jpg",
            "production_companies": [
                {
                    "id": 25,
                    "logo_path": "/qZCc1lty5FzX30aOCVRBLzaVmcp.png",
                    "name": "20th Century Fox",
                    "origin_country": "US"
                },
                {
                    "id": 22213,
                    "logo_path": "/qx9K6bFWJupwde0xQDwOvXkOaL8.png",
                    "name": "TSG Entertainment",
                    "origin_country": "US"
                },
                {
                    "id": 7076,
                    "logo_path": "/8BFxn9NUWSgp0ndih569Gm62xiC.png",
                    "name": "Chernin Entertainment",
                    "origin_country": "US"
                },
                {
                    "id": 138755,
                    "logo_path": null,
                    "name": "Turnpike Films",
                    "origin_country": "US"
                }
            ],
            "production_countries": [
                {
                    "iso_3166_1": "US",
                    "name": "United States of America"
                }
            ],
            "release_date": "2019-11-13",
            "revenue": 225508210,
            "runtime": 153,
            "spoken_languages": [
                {
                    "english_name": "French",
                    "iso_639_1": "fr",
                    "name": "Français"
                },
                {
                    "english_name": "Japanese",
                    "iso_639_1": "ja",
                    "name": "日本語"
                },
                {
                    "english_name": "Italian",
                    "iso_639_1": "it",
                    "name": "Italiano"
                },
                {
                    "english_name": "English",
                    "iso_639_1": "en",
                    "name": "English"
                }
            ],
            "status": "Released",
            "tagline": "They took the American dream for a ride",
            "title": "Ford v Ferrari",
            "video": false,
            "vote_average": 8.006,
            "vote_count": 8693
        },
        {
            "adult": false,
            "backdrop_path": "/ZtcGMc204JsNqfjS9lU6udRgpo.jpg",
            "belongs_to_collection": null,
            "budget": 250000000,
            "genres": [
                {
                    "id": 28,
                    "name": "Action"
                },
                {
                    "id": 18,
                    "name": "Drama"
                }
            ],
            "homepage": "https://www.f1themovie.com",
            "id": 911430,
            "imdb_id": "tt16311594",
            "origin_country": [
                "US"
            ],
            "original_language": "en",
            "original_title": "F1",
            "overview": "Racing legend Sonny Hayes is coaxed out of retirement to lead a struggling Formula 1 team—and mentor a young hotshot driver—while chasing one more chance at glory.",
            "popularity": 38.6237,
            "poster_path": "/vqBmyAj0Xm9LnS1xe1MSlMAJyHq.jpg",
            "production_companies": [
                {
                    "id": 81,
                    "logo_path": "/8wOfUhA7vwU2gbPjQy7Vv3EiF0o.png",
                    "name": "Plan B Entertainment",
                    "origin_country": "US"
                },
                {
                    "id": 130,
                    "logo_path": "/c9dVHPOL3cqCr2593Ahk0nEKTEM.png",
                    "name": "Jerry Bruckheimer Films",
                    "origin_country": "US"
                },
                {
                    "id": 199632,
                    "logo_path": null,
                    "name": "Dawn Apollo Films",
                    "origin_country": "US"
                },
                {
                    "id": 194232,
                    "logo_path": "/oE7H93u8sy5vvW5EH3fpCp68vvB.png",
                    "name": "Apple Studios",
                    "origin_country": "US"
                },
                {
                    "id": 19647,
                    "logo_path": null,
                    "name": "Monolith Pictures",
                    "origin_country": "US"
                }
            ],
            "production_countries": [
                {
                    "iso_3166_1": "US",
                    "name": "United States of America"
                }
            ],
            "release_date": "2025-06-25",
            "revenue": 631627111,
            "runtime": 156,
            "spoken_languages": [
                {
                    "english_name": "Danish",
                    "iso_639_1": "da",
                    "name": "Dansk"
                },
                {
                    "english_name": "English",
                    "iso_639_1": "en",
                    "name": "English"
                },
                {
                    "english_name": "German",
                    "iso_639_1": "de",
                    "name": "Deutsch"
                },
                {
                    "english_name": "Spanish",
                    "iso_639_1": "es",
                    "name": "Español"
                }
            ],
            "status": "Released",
            "tagline": "Let's ride.",
            "title": "F1",
            "video": false,
            "vote_average": 7.801,
            "vote_count": 3114
        },
        {
            "adult": false,
            "backdrop_path": "/2OHa6ukEq3Hce7Pc2kvu8wkmMFY.jpg",
            "belongs_to_collection": {
                "id": 52785,
                "name": "xXx Collection",
                "poster_path": "/s13xGJSH3eEWPjSjDvI1iCqkwVg.jpg",
                "backdrop_path": "/jSfCi0onZRDxbeg2dPJgB5iAoxX.jpg"
            },
            "budget": 70000000,
            "genres": [
                {
                    "id": 28,
                    "name": "Action"
                },
                {
                    "id": 12,
                    "name": "Adventure"
                },
                {
                    "id": 53,
                    "name": "Thriller"
                },
                {
                    "id": 80,
                    "name": "Crime"
                },
                {
                    "id": 18,
                    "name": "Drama"
                }
            ],
            "homepage": "http://www.sonypictures.com/movies/xxx/",
            "id": 7451,
            "imdb_id": "tt0295701",
            "origin_country": [
                "US"
            ],
            "original_language": "en",
            "original_title": "xXx",
            "overview": "Xander Cage is your standard adrenaline junkie with no fear and a lousy attitude. When the US Government \"recruits\" him to go on a mission, he's not exactly thrilled. His mission: to gather information on an organization that may just be planning the destruction of the world, led by the nihilistic Yorgi.",
            "popularity": 79.3627,
            "poster_path": "/xeEw3eLeSFmJgXZzmF2Efww0q3s.jpg",
            "production_companies": [
                {
                    "id": 497,
                    "logo_path": "/wmxHM7w6JxbPwaopC6Sl4QSG2uH.png",
                    "name": "Revolution Studios",
                    "origin_country": "US"
                }
            ],
            "production_countries": [
                {
                    "iso_3166_1": "US",
                    "name": "United States of America"
                }
            ],
            "release_date": "2002-08-09",
            "revenue": 277448382,
            "runtime": 124,
            "spoken_languages": [
                {
                    "english_name": "Czech",
                    "iso_639_1": "cs",
                    "name": "Český"
                },
                {
                    "english_name": "English",
                    "iso_639_1": "en",
                    "name": "English"
                },
                {
                    "english_name": "German",
                    "iso_639_1": "de",
                    "name": "Deutsch"
                },
                {
                    "english_name": "Spanish",
                    "iso_639_1": "es",
                    "name": "Español"
                },
                {
                    "english_name": "Russian",
                    "iso_639_1": "ru",
                    "name": "Pусский"
                }
            ],
            "status": "Released",
            "tagline": "A new breed of secret agent.",
            "title": "xXx",
            "video": false,
            "vote_average": 5.983,
            "vote_count": 4740
        },
        {
            "adult": false,
            "backdrop_path": "/en3GU5uGkKaYmSyetHV4csHHiH3.jpg",
            "belongs_to_collection": null,
            "budget": 50000000,
            "genres": [
                {
                    "id": 10752,
                    "name": "War"
                },
                {
                    "id": 28,
                    "name": "Action"
                },
                {
                    "id": 18,
                    "name": "Drama"
                }
            ],
            "homepage": "https://a24films.com/films/civil-war",
            "id": 929590,
            "imdb_id": "tt17279496",
            "origin_country": [
                "GB",
                "US"
            ],
            "original_language": "en",
            "original_title": "Civil War",
            "overview": "In the near future, a group of war journalists attempt to survive while reporting the truth as the United States stands on the brink of civil war.",
            "popularity": 12.7734,
            "poster_path": "/sh7Rg8Er3tFcN9BpKIPOMvALgZd.jpg",
            "production_companies": [
                {
                    "id": 284,
                    "logo_path": "/6a26if3IKy7mlrQuGHHVp6ufQtF.png",
                    "name": "DNA Films",
                    "origin_country": "GB"
                },
                {
                    "id": 142269,
                    "logo_path": "/ggrWFqk5mPMks0vE3aCy3l9e0dv.png",
                    "name": "IPR.VC",
                    "origin_country": "FI"
                },
                {
                    "id": 41077,
                    "logo_path": "/1ZXsGaFPgrgS6ZZGS37AqD5uU12.png",
                    "name": "A24",
                    "origin_country": "US"
                }
            ],
            "production_countries": [
                {
                    "iso_3166_1": "FI",
                    "name": "Finland"
                },
                {
                    "iso_3166_1": "GB",
                    "name": "United Kingdom"
                },
                {
                    "iso_3166_1": "US",
                    "name": "United States of America"
                }
            ],
            "release_date": "2024-04-10",
            "revenue": 126542249,
            "runtime": 109,
            "spoken_languages": [
                {
                    "english_name": "English",
                    "iso_639_1": "en",
                    "name": "English"
                }
            ],
            "status": "Released",
            "tagline": "Welcome to the frontline.",
            "title": "Civil War",
            "video": false,
            "vote_average": 6.848,
            "vote_count": 4043
        }
    ])
    const { intent, movies, setIntent, setMovies } = useMovie();


    // const GEMINI_API_KEY = "AIzaSyAeH8k-M-HoY118U7g4G-jocM5xqtzuTXc";
    // const URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${GEMINI_API_KEY}`;
    // const TMDB_API_KEY = "128b34260efd7060913b3ac81027fded";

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
                    // const selectedMovies = await finalMovieRecommendation(userIntent, movies)
                    const selectedMovies = await finalMovieRecommendation(movies)
                    console.log(selectedMovies);
                    setMovies(selectedMovies)
                }}>Rock On!</ShimmerButton>
            </div>
            {intent &&
                <div>{intent.mood}</div>
            }

            {/* {movies && 
        movies.map(movie => {
          return (
            <>
            <div>
                {movie.original_title} {`${movie.title === movie.original_title ? "" : `(${movie.title})`}`}
            </div>
            <div>Release Date - {movie.release_date}</div>
            <div>{movie.overview}</div>
            <div>
              {movie.genres.map(genre => {
                return (
                  <span>{genre.name}, </span>
                )
              })}
            </div>
            </>
          )
        })
      } */}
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
