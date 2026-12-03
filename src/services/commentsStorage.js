import { readStorage, writeStorage } from "@/utils/storage";

const AUTHOR_KEY = "cinescope:author";
const commentsKey = (movieId) => `cinescope:comments:${movieId}`;

export const loadComments = (movieId) => {
  const data = readStorage(commentsKey(movieId), []);
  return Array.isArray(data) ? data : [];
};

export const saveComments = (movieId, comments) =>
  writeStorage(commentsKey(movieId), comments);

export const loadAuthorName = () => readStorage(AUTHOR_KEY, "");

export const saveAuthorName = (name) => writeStorage(AUTHOR_KEY, name);