import { useEffect, useState } from 'react'
import { Navigate, Route, Routes } from 'react-router-dom'
import { useFavourites } from './hooks/useFavourites'
import { Navbar } from './components/Navbar'
import { Toast } from './components/Toast'
import { ErrorBoundary } from './components/ErrorBoundary'
import { ScrollTopButton } from './components/ScrollTopButton'
import { HomePage } from './pages/HomePage'
import { MovieDetailsPage } from './pages/MovieDetailsPage'
import { FavouritesPage } from './pages/FavouritesPage'
import './App.css'

function App() {
  const {
    favourites,
    getFavourite,
    isFavourite,
    toggleFavourite,
    updateFavouriteMeta,
    clearFavourites,
  } = useFavourites()

  const [toastMessage, setToastMessage] = useState('')

  useEffect(() => {
    if (!toastMessage) return
    const timer = setTimeout(() => setToastMessage(''), 2400)
    return () => clearTimeout(timer)
  }, [toastMessage])

  function handleToggleFavourite(movie) {
    const added = toggleFavourite(movie)
    setToastMessage(
      added
        ? `Saved "${movie.title}" to Favourites`
        : `Removed "${movie.title}" from Favourites`,
    )
  }

  function handleClearFavourites() {
    clearFavourites()
    setToastMessage('Cleared all favourites')
  }

  return (
    <div className="app-shell">
      <Navbar favouritesCount={favourites.length} />

      <main>
        <ErrorBoundary>
          <Routes>
            <Route
              path="/"
              element={
                <HomePage
                  getFavourite={getFavourite}
                  isFavourite={isFavourite}
                  onToggleFavourite={handleToggleFavourite}
                />
              }
            />
            <Route
              path="/movie/:id"
              element={
                <MovieDetailsPage
                  getFavourite={getFavourite}
                  isFavourite={isFavourite}
                  onToggleFavourite={handleToggleFavourite}
                  onUpdateFavouriteMeta={updateFavouriteMeta}
                />
              }
            />
            <Route
              path="/favourites"
              element={
                <FavouritesPage
                  favourites={favourites}
                  getFavourite={getFavourite}
                  isFavourite={isFavourite}
                  onToggleFavourite={handleToggleFavourite}
                  onClearFavourites={handleClearFavourites}
                />
              }
            />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </ErrorBoundary>
      </main>

      <ScrollTopButton />
      <Toast message={toastMessage} />
    </div>
  )
}

export default App
