import { api } from "./client";

export const fetchPerson = async (personId, signal) => {
  const { data } = await api.get(`/person/${personId}`, {
    params: { language: "en-US" },
    signal,
  });
  return data;
};