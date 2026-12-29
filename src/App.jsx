import { Navigate, Route, Routes } from 'react-router-dom'
import { useFavourites } from './hooks/useFavourites'
import { Navbar } from './components/Navbar'
import { HomePage } from './pages/HomePage'
import { MovieDetailsPage } from './pages/MovieDetailsPage'
import { FavouritesPage } from './pages/FavouritesPage'
import './App.css'

function App() {
  const { favourites, isFavourite, toggleFavourite, clearFavourites } =
    useFavourites()

  return (
    <div className="app-shell">
      <Navbar favouritesCount={favourites.length} />

      <main>
        <Routes>
          <Route
            path="/"
            element={
              <HomePage
                isFavourite={isFavourite}
                onToggleFavourite={toggleFavourite}
              />
            }
          />
          <Route
            path="/movie/:id"
            element={
              <MovieDetailsPage
                isFavourite={isFavourite}
                onToggleFavourite={toggleFavourite}
              />
            }
          />
          <Route
            path="/favourites"
            element={
              <FavouritesPage
                favourites={favourites}
                isFavourite={isFavourite}
                onToggleFavourite={toggleFavourite}
                onClearFavourites={clearFavourites}
              />
            }
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  )
}

export default App
