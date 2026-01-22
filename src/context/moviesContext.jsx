import { createContext, useContext, useReducer } from "react";

const initialState = {
  intent: null,
  movies: [],
};

function movieReducer(state, action) {
  switch (action.type) {
    case "SET_INTENT":
      return { ...state, intent: action.payload };

    case "SET_MOVIES":
      return { ...state, movies: action.payload };

    case "SET_SELECTED_MOVIE":
      return { ...state, selectedMovie: action.payload };

    case "RESET":
      return initialState;

    default:
      return state;
  }
}

const MovieContext = createContext(null);

export function MovieProvider({ children }) {
  const [state, dispatch] = useReducer(movieReducer, initialState);

  /* 5️⃣ Action Creators (Redux-style) */
  const setIntent = (intent) =>
    dispatch({ type: "SET_INTENT", payload: intent });

  const setMovies = (movies) =>
    dispatch({ type: "SET_MOVIES", payload: movies });

  return (
    <MovieContext.Provider
      value={{
        ...state,
        setIntent,
        setMovies,
      }}
    >
      {children}
    </MovieContext.Provider>
  );
}

export function useMovie() {
  const context = useContext(MovieContext);
  if (!context) {
    throw new Error("useMovie must be used within MovieProvider");
  }
  return context;
}
