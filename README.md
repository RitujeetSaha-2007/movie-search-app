# CineFind — Movie Search App

A React movie search & watchlist application powered by the public iTunes Search & Lookup API with debounced search, client-side routing for movie details, personal ratings/notes, and persistent favourites saved in `localStorage`.

- **Live Demo (Vercel):** _Add your Vercel URL here after deploying_
- **Repository:** https://github.com/RitujeetSaha-2007/movie-search-app

## Features

- **Public Movie Search with Loading & Error States:** Fetches real movies with `AbortController` cancellation, loading spinner, error retry handling, and empty-state messaging.
- **Debounced Search Box (Stretch Goal):** Custom `useDebounce` hook (400ms delay) prevents redundant API calls while typing, plus `/` keyboard shortcut to focus search.
- **Movie Details Page & "More Like This":** Uses `react-router-dom` (`/movie/:id`) to display full synopsis, director, runtime, rating, trailer preview, and related movies.
- **Watchlist Tracker (`localStorage`):**
  - Save/remove favourites with toast notifications
  - Track **Want to Watch** vs **Watched** status
  - Rate movies 1–5 stars and write personal review notes
  - Filter watchlist by status and **Export JSON**
- **Discovery Controls:** Sort by relevance, newest/oldest year, or title (A–Z); filter by genre; toggle between **Grid** and **List** views; paginate with **Show More**; and reuse **Recent Searches** saved in `localStorage`.

## Project Structure

- `src/services/movieApi.js` — Keyless public iTunes Search/Lookup API client and response normalizer.
- `src/hooks/useDebounce.js` — Reusable debounce hook for the search input.
- `src/hooks/useFavourites.js` — `localStorage`-backed watchlist, ratings, and notes (`cinefind_favourites_v1`).
- `src/hooks/useRecentSearches.js` — `localStorage`-backed recent search history (`cinefind_recent_searches_v1`).
- `src/components/Navbar.jsx` — Top navigation with live favourites count badge.
- `src/components/SearchBar.jsx` — Debounced search input (`/` shortcut), genre filter, sort selector, quick chips, and recent searches.
- `src/components/MovieCard.jsx` — Poster card supporting Grid and List layouts, watched badge, and user rating display.
- `src/components/StatusBanner.jsx` — Unified loading, error-with-retry, and empty-state banner.
- `src/components/Toast.jsx` — Live toast feedback for watchlist actions.
- `src/pages/HomePage.jsx` — Search view with debounced fetching, sorting, Grid/List toggle, and pagination.
- `src/pages/MovieDetailsPage.jsx` — Routed details view (`/movie/:id`) with personal tracker, trailer preview, and related movies.
- `src/pages/FavouritesPage.jsx` — Watchlist view (`/favourites`) with status filter tabs and JSON export.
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
