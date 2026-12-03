import { api } from "./client";

export const fetchGenres = async (signal) => {
  const { data } = await api.get("/genre/movie/list", {
    params: { language: "en-US" },
    signal,
  });
  return data.genres;
};