import { useEffect, useState } from "react";
import { subscribeToFavouriteMovies } from "./FavouriteModel";
import { useAuth } from "../../hooks/useAuth";
import type { HomeViewState } from "../../types/home";

export const useFavouriteViewModel = () => {
  const { user } = useAuth();
  const [state, setState] = useState<HomeViewState>({
    loading: true,
    error: null,
    movies: [],
  });

  useEffect(() => {
    if (!user) {
      return;
    }

    const unsubscribe = subscribeToFavouriteMovies(
      user.uid,
      (movies) => {
        setState({
          loading: false,
          error: null,
          movies,
        });
      },
      (error) => {
        setState({
          loading: false,
          error: error.message || "Failed to load favourites.",
          movies: [],
        });
      }
    );

    return () => unsubscribe();
  }, [user]);

  if (!user) {
    return { loading: false, error: null, movies: [] };
  }

  return state;
};
