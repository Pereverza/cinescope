# CineScope — Movie Search

A dark, responsive movie discovery app built with **React** and the **TMDB API**.
Browse what is trending today, search any film by title, open a movie page with its cast and reviews, and jump back to exactly where you were.

**Live demo:** https://goit-react-hw-05-alpha-swart.vercel.app

![Home page](docs/home.jpg)

## Features

- **Trending today** — a hero banner with the #1 movie plus a grid of today's trending films.
- **Search** with suggestion chips, results counter and a **Load more** button (pagination).
- **Movie page** — backdrop, poster, rating, runtime, genres and overview.
- **Cast and Reviews tabs** — nested routes that load their own data.
- **Remembers where you came from** — the "Back" button returns to the exact search or page.
- **Shareable URLs** — the search query lives in the URL (`/movies?query=dune`).
- **Loading, empty and error states** with friendly messages (not found, network error, rejected request).
- **Safe data fetching** — requests are cancelled when you navigate away, so a slow response can never replace a newer one.
- **Responsive** design (checked at 390 px: no horizontal scroll) and lazy-loaded images.
- **Code splitting** — every page is loaded on demand with `React.lazy`.

| Search | Movie page |
| --- | --- |
| ![Search](docs/search.jpg) | ![Movie page](docs/details.jpg) |

| Mobile search | Mobile movie page |
| --- | --- |
| <img src="docs/mobile-search.jpg" width="260" alt="Mobile search"> | <img src="docs/mobile-details.jpg" width="260" alt="Mobile movie page"> |

## Tech stack

- React 19, React Router 7 (nested routes, search params, route state)
- Vite 6, ESLint
- Axios with request cancellation (`AbortController`)
- CSS Modules, Manrope font
- [TMDB API](https://developer.themoviedb.org/docs)
- Deployed on Vercel (SPA rewrite in `vercel.json`)

## Project structure

```
src/
  api/tmdb-api.js        API client and error messages
  hooks/useFetch.js      data fetching with cancellation and error handling
  components/            Navigation, MovieList, MovieCast, MovieReviews, Loader
  pages/                 HomePage, MoviesPage, MovieDetailsPage, NotFoundPage
```

## Getting started

```bash
git clone https://github.com/Pereverza/goit-react-hw-05.git
cd goit-react-hw-05
npm install
npm run dev
```

Other scripts: `npm run build`, `npm run preview`, `npm run lint`.

## Notes

The app uses a TMDB **read-only** access token. For your own deployment, create a free TMDB key and keep it in an environment variable instead of the source code.

This product uses the TMDB API but is not endorsed or certified by TMDB.
