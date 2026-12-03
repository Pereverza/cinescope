import { api, toPage } from "./client";

export const fetchTrendingMovies = async (page = 1, signal) => {
  const { data } = await api.get("/trending/movie/day", {
    params: { page },
    signal,
  });
  return toPage(data);
};

export const searchMovies = async (query, page = 1, signal) => {
  const { data } = await api.get("/search/movie", {
    params: { query, page, language: "en-US", include_adult: false },
    signal,
  });
  return toPage(data);
};

export const fetchMovieDetails = async (movieId, signal) => {
  const { data } = await api.get(`/movie/${movieId}`, { signal });
  return data;
};

export const fetchMovieCast = async (movieId, signal) => {
  const { data } = await api.get(`/movie/${movieId}/credits`, { signal });
  return data.cast;
};

export const fetchMovieReviews = async (movieId, signal) => {
  const { data } = await api.get(`/movie/${movieId}/reviews`, { signal });
  return data.results;
};

const discover = async (filters, page, signal) => {
  const { data } = await api.get("/discover/movie", {
    params: {
      ...filters,
      sort_by: "popularity.desc",
      include_adult: false,
      language: "en-US",
      page,
    },
    signal,
  });
  return toPage(data);
};

export const fetchMoviesByGenre = (genreId, page = 1, signal) =>
  discover({ with_genres: genreId }, page, signal);

export const fetchMoviesByActor = (personId, page = 1, signal) =>
  discover({ with_cast: personId }, page, signal);