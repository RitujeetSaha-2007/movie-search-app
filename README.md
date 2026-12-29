# CineFind — Movie Search App

A React movie search application powered by a public movie API (iTunes Search & Lookup API) with debounced search, client-side routing for movie details, and persistent favourites saved in `localStorage`.

- **Live Demo (Vercel):** _Add your Vercel URL here after deploying_
- **Repository:** https://github.com/RitujeetSaha-2007/movie-search-app

## Features

- **Public Movie Search with Loading & Error States:** Fetches real movies with `AbortController` cancellation, loading spinner, empty-state messaging, and error retry handling.
- **Debounced Search Box (Stretch Goal):** Uses a custom `useDebounce` hook (400ms delay) so typing doesn't trigger redundant API requests on every keystroke.
- **Movie Details Page with Routing:** Uses `react-router-dom` (`/movie/:id`) to display full movie metadata, synopsis, director, runtime, content rating, and trailer preview (including direct-URL lookup if refreshed).
- **Persistent Favourites (`localStorage`):** Save or remove favourites from search results or the details page, view them on `/favourites`, and keep them across browser reloads.
- **Genre Filtering & Quick Suggestions:** Filter fetched results by genre or click quick-search chips (`Inception`, `Interstellar`, `Spider-Man`, `Dune`, `Batman`).

## Project Structure

- `src/services/movieApi.js` — Keyless public iTunes Search/Lookup API client and response normalizer.
- `src/hooks/useDebounce.js` — Reusable debounce hook for the search input.
- `src/hooks/useFavourites.js` — `localStorage`-backed favourites state (`cinefind_favourites_v1`).
- `src/components/Navbar.jsx` — Top navigation with live favourites count badge.
- `src/components/SearchBar.jsx` — Debounced search input, genre filter, and quick-search chips.
- `src/components/MovieCard.jsx` — Movie poster card with link to details and favourite toggle.
- `src/components/StatusBanner.jsx` — Unified loading, error-with-retry, and empty-state banner.
- `src/pages/HomePage.jsx` — Search view with debounced fetching and genre filtering.
- `src/pages/MovieDetailsPage.jsx` — Routed details view (`/movie/:id`) with trailer preview.
- `src/pages/FavouritesPage.jsx` — Saved watchlist view (`/favourites`).
- `vercel.json` — SPA rewrite rules so direct route refreshes work on Vercel.

## Tech Stack

- React 19 + Vite
- React Router (`react-router-dom`)
- Public iTunes Search API (no API key required)
- `localStorage` + Vanilla CSS

## Run Locally

```bash
git clone https://github.com/RitujeetSaha-2007/movie-search-app.git
cd movie-search-app
npm install
npm run dev
```

## Build & Lint

```bash
npm run lint
npm run build
```
