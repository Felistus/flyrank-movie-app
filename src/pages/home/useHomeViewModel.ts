import { useEffect, useState } from "react";
import { fetchMoviesFromOmdb } from "./HomeModel";
import type { HomeViewState } from "../../types/home";

export const useHomeViewModel = () => {
  const [state, setState] = useState<HomeViewState>({
    loading: true,
    error: null,
    movies: [],
  });

  useEffect(() => {
    const loadMovies = async (): Promise<void> => {
      try {
        const movies = await fetchMoviesFromOmdb();

        setState({
          loading: false,
          error: null,
          movies,
        });
      } catch (error) {
        setState({
          loading: false,
          error:
            error instanceof Error ? error.message : "Unknown error occurred.",
          movies: [],
        });
      }
    };

    loadMovies();
  }, []);

  return state;
};
