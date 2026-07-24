import type { HomeModel } from "../../types/home";

const searchTerms = [
  "batman",
  "superman",
  "spider man",
  "thor",
  "avatar",
  "inception",
  "interstellar",
  "impossible",
];

export const getRandomSearchTerm = () => {
  const randomIndex = Math.floor(Math.random() * searchTerms.length);
  return searchTerms[randomIndex];
};

export const createHomeModel = (data: Partial<HomeModel> = {}): HomeModel => ({
  title: data.title ?? "",
  year: data.year ?? "",
  poster: data.poster ?? "",
  imdbID: data.imdbID ?? "",
  type: data.type ?? "",
});

export const fetchMoviesFromOmdb = async () => {
  const apiKey = import.meta.env.VITE_OMDB_API_KEY;
  const baseUrl = import.meta.env.VITE_OMDB_BASE_URL;
  const search = getRandomSearchTerm();

  if (!apiKey || !baseUrl) {
    throw new Error("OMDb configuration is missing.");
  }

  const response = await fetch(
    `${baseUrl}?apikey=${apiKey}&s=${encodeURIComponent(search)}`,
  );

  if (!response.ok) {
    throw new Error("Failed to fetch movie data.");
  }

  const data = await response.json();

  if (data.Response === "False") {
    throw new Error(data.Error || "No movies found.");
  }

  return (data.Search ?? []).map(
    (
      item: Partial<HomeModel> & {
        Title?: string;
        Year?: string;
        Poster?: string;
        imdbID?: string;
        Type?: string;
      },
    ) =>
      createHomeModel({
        title: item.Title ?? "",
        year: item.Year ?? "",
        poster: item.Poster ?? "",
        imdbID: item.imdbID ?? "",
        type: item.Type ?? "",
      }),
  );
};