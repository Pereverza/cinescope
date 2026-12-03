import { IMAGE_BASE_URL } from "@/constants/tmdb";

export const getImageUrl = (path, size) => `${IMAGE_BASE_URL}/${size}${path}`;