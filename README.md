# 🎬 Lazey Movies

An intelligent movie recommendation system that uses AI to understand your mood and suggest personalized movies. Simply describe how you're feeling, and Lazey Movies will recommend films tailored to your emotional state and preferences.

## ✨ Features

- **AI-Powered Mood Detection**: Uses Google's Gemini AI to analyze your mood and preferences from natural language input
- **Smart Movie Matching**: Intelligently searches and scores movies based on:
  - Genre preferences inferred from mood
  - Popularity and ratings
  - Release era/time period
  - Language preferences
  - User-specified inclusions/exclusions
- **Beautiful UI**: Modern, animated interface with:
  - Aurora gradient effects
  - Smooth text animations
  - Interactive word rotation
  - Rainbow button effects
  - Responsive design
- **Real-time Recommendations**: Fetches movies from The Movie Database (TMDB) API and ranks them based on relevance

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn
- API Keys:
  - [Google Gemini API Key](https://aistudio.google.com/apikey)
  - [TMDB API Key](https://www.themoviedb.org/settings/api)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd lazeymovies
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file in the root directory:
```env
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

The app will be available at `http://localhost:5173` (or the port shown in your terminal).

## 📦 Build & Deploy

### Development
```bash
npm run dev
```

### Production Build
```bash
npm run build
```

### Preview Build
```bash
npm run preview
```

### Linting
```bash
npm lint
```

## 🏗️ Project Structure

```
src/
├── components/
│   ├── components/ui/          # Reusable UI components
│   │   ├── aurora-text.jsx      # Aurora gradient text effect
│   │   ├── globe.jsx            # 3D globe visualization
│   │   ├── hyper-text.jsx       # Hypertext animation
│   │   ├── input.jsx            # Styled input field
│   │   ├── rainbow-button.jsx   # Rainbow gradient button
│   │   ├── shimmer-button.jsx   # Shimmer effect button
│   │   ├── text-animate.jsx     # Text animation component
│   │   └── word-rotate.jsx      # Rotating word display
│   └── lib/
│       └── utils.js             # Utility functions
├── context/
│   └── moviesContext.jsx        # React Context for global state
├── scripts/
│   ├── aiSentimentCall.js       # Gemini AI sentiment analysis
│   ├── aiMovieRecommendations.js # AI-based movie ranking
│   └── tmdbMovieCall.js         # TMDB API integration
├── App.jsx                      # Main application component
├── App.css                      # Application styles
├── main.jsx                     # Application entry point
└── index.css                    # Global styles
```

## 🔄 How It Works

### 1. Mood Analysis
When you enter your mood/preference, the app sends it to Google's Gemini API which:
- Analyzes the emotional tone
- Infers movie genres based on mood
- Detects language preferences
- Extracts other relevant preferences

### 2. Movie Fetching
The Gemini response is used to query TMDB API for movies matching:
- Inferred genres
- Excluded genres
- Language preferences
- Release era

### 3. Intelligent Ranking
All fetched movies are scored based on:
- Genre matches (up to 40 points)
- Popularity score (up to 20 points)
- Vote average (up to 15 points)
- Vote count/confidence (up to 10 points)
- Language match (up to 10 points)
- Era relevance (if specified)

### 4. Final Selection
The top-ranked movies are displayed with mood-specific messages to enhance the user experience.

## 🛠️ Tech Stack

- **Frontend Framework**: React 19
- **Build Tool**: Vite 7
- **Styling**: Tailwind CSS 4 + Custom CSS
- **Animations**: Motion library for smooth transitions
- **UI Components**: Radix UI primitives
- **State Management**: React Context API
- **AI/ML**: Google Gemini 2.5 Flash API
- **Movie Data**: The Movie Database (TMDB) API
- **Icons**: Lucide React
- **Linting**: ESLint 9

## 🎨 UI Components

All custom UI components are built with accessibility and performance in mind:

- **Aurora Text**: Animated gradient text effect
- **Text Animate**: Character-by-character animation
- **Word Rotate**: Rotating word carousel
- **Rainbow Button**: Gradient button with hover effects
- **Shimmer Button**: Button with shimmer animation
- **Input**: Styled form input with placeholders
- **Globe**: Interactive 3D globe visualization

## 📝 Environment Variables

Required environment variables (create a `.env.local` file):

```env
VITE_GEMINI_API_KEY=your_google_gemini_api_key
VITE_TMDB_API_KEY=your_tmdb_api_key
```

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the MIT License.

## 🔗 Resources

- [React Documentation](https://react.dev)
- [Vite Documentation](https://vitejs.dev)
- [Tailwind CSS Documentation](https://tailwindcss.com)
- [Google Gemini API](https://ai.google.dev)
- [TMDB API Documentation](https://developer.themoviedb.org)

## 📧 Support

For issues and questions, please open an issue in the repository.
