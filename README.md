# CineScope — Movie Search

A dark, responsive movie discovery app built with **React** and the **TMDB API**.
Browse what is trending today, search any film by title, explore genres and actors, read cast and reviews, and leave comments.

**Live:** https://goit-react-hw-05-alpha-swart.vercel.app

![Home page](docs/home.jpg)

## Features

- **Trending today** — a hero banner with the #1 movie plus a grid of today's trending films.
- **Search** with suggestion chips and a results counter.
- **Infinite scroll** on the home page, in search, and on genre and actor pages — the next pages load automatically (a "Load more" button stays as a fallback for keyboard users).
- **Movie page** — large poster, backdrop, rating, runtime, genres and overview.
- **Clickable genres** — open a list of the most popular movies in that genre.
- **Clickable cast** — open an actor page with a photo, short biography and all their movies.
- **Cast, Reviews and Comments tabs** — nested routes that load their own data.
- **Comments form** — validation, character counter, delete; comments are saved in the browser (`localStorage`) because the app has no backend.
- **Remembers where you came from** — the "Back" button returns to the exact page you left.
- **Shareable URLs** — the search query lives in the URL (`/movies?query=dune`).
- **Loading, empty and error states** with friendly messages.
- **Safe data fetching** — requests are cancelled when you navigate away, so a slow response never replaces a newer one.
- **Responsive** layout and lazy-loaded images, code splitting with `React.lazy`.

| Search | Movie page |
| --- | --- |
| ![Search](docs/search.jpg) | ![Movie page](docs/details.jpg) |

| Actor page | Mobile |
| --- | --- |
| ![Actor page](docs/actor.jpg) | <img src="docs/mobile-search.jpg" width="200" alt="Mobile search"> <img src="docs/mobile-details.jpg" width="200" alt="Mobile movie page"> |

## Tech stack

- React 19, React Router 7 (nested routes, search params, route state)
- Vite 6, ESLint
- Axios with request cancellation (`AbortController`)
- CSS Modules, Manrope font
- [TMDB API](https://developer.themoviedb.org/docs)

## Project structure

```
src/
  api/             TMDB client, split by resource (movies, genres, people)
  components/      shared UI: BackLink, Loader, LoadMore, MovieList, Navigation
  constants/       TMDB image settings, search suggestions
  features/
    movie-details/ MovieCast, MovieReviews, MovieComments
  hooks/           useFetch, usePaginatedFetch
  pages/           HomePage, MoviesPage, MovieDetailsPage, GenrePage, PersonPage, NotFoundPage
  services/        commentsStorage (saving comments in the browser)
  styles/          global styles
  utils/           format, image and storage helpers
```

Imports use the `@/` alias for `src/` (for example `import { fetchGenres } from "@/api"`).

## Getting started

```bash
git clone <repository-url>
cd cinescope
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Notes

The app uses a TMDB **read-only** access token (see `src/api/client.js`). For your own deployment, create a free TMDB key and keep it in an environment variable instead of the source code.

This product uses the TMDB API but is not endorsed or certified by TMDB.
