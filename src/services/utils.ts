import { ref, push, query, orderByChild, equalTo, get, remove } from "firebase/database";
import { db } from "../config/firebase";
import type { HomeModel } from "../types/home";

export const addMovieToFavourites = async (
  userId: string,
  movie: HomeModel,
  setLoading?: (loading: boolean) => void
) => {
  if (setLoading) setLoading(true);
  try {
    const favouritesRef = ref(db, `favourites/${userId}`);
    await push(favouritesRef, movie);
    console.log("Movie added to favourites:", movie.title);
  } catch (error) {
    console.error("Error adding movie to favourites:", error);
  } finally {
    if (setLoading) setLoading(false);
  }
};

export const removeMovieFromFavourites = async (
  userId: string,
  imdbID: string,
  setLoading?: (loading: boolean) => void
) => {
  if (setLoading) setLoading(true);
  try {
    const favouritesRef = ref(db, `favourites/${userId}`);
    const q = query(favouritesRef, orderByChild("imdbID"), equalTo(imdbID));
    const snapshot = await get(q);
    
    if (snapshot.exists()) {
      const updates: Promise<void>[] = [];
      snapshot.forEach((child) => {
        updates.push(remove(child.ref));
      });
      await Promise.all(updates);
      console.log("Movie removed from favourites:", imdbID);
    }
  } catch (error) {
    console.error("Error removing movie from favourites:", error);
  } finally {
    if (setLoading) setLoading(false);
  }
};
