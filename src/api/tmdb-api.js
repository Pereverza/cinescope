import axios from "axios";

const ACCESS_TOKEN =
  "eyJhbGciOiJIUzI1NiJ9.eyJhdWQiOiI5ZmJiNjQ3ZmI1Yzg3MmM0NDI3YmFlNDI4OGQ0MjZmNyIsIm5iZiI6MTc0NDczMjg3My43NzUsInN1YiI6IjY3ZmU4MmM5ZGU1ZTRkZWM2MmFlODQyZiIsInNjb3BlcyI6WyJhcGlfcmVhZCJdLCJ2ZXJzaW9uIjoxfQ.et1qoLcJ4zUXYfKuuLAyrqkymN3Om3Tn1zdnXOYXP6g";

const api = axios.create({
  baseURL: "https://api.themoviedb.org/3",
  headers: { Authorization: `Bearer ${ACCESS_TOKEN}` },
});

export const isCanceled = axios.isCancel;

export const getErrorMessage = (error) => {
  const status = error?.response?.status;
  if (status === 404) return "We couldn't find what you were looking for.";
  if (status === 401) return "The movie database rejected the request (invalid access token).";
  if (!error?.response) return "Network error. Check your connection and try again.";
  return "Something went wrong. Please try again later.";
};

export const fetchTrendingMovies = async (signal) => {
  const { data } = await api.get("/trending/movie/day", { signal });
  return data.results;
};

export const searchMovies = async (query, page = 1, signal) => {
  const { data } = await api.get("/search/movie", {
    params: { query, page, language: "en-US", include_adult: false },
    signal,
  });
  return {
    results: data.results,
    totalPages: data.total_pages,
    totalResults: data.total_results,
  };
};

export const fetchMovieDetails = async (id, signal) => {
  const { data } = await api.get(`/movie/${id}`, { signal });
  return data;
};

export const fetchMovieCast = async (id, signal) => {
  const { data } = await api.get(`/movie/${id}/credits`, { signal });
  return data.cast;
};

export const fetchMovieReviews = async (id, signal) => {
  const { data } = await api.get(`/movie/${id}/reviews`, { signal });
  return data.results;
};