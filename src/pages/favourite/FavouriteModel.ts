import { ref, onValue } from "firebase/database";
import { db } from "../../config/firebase";
import type { HomeModel } from "../../types/home";

export const subscribeToFavouriteMovies = (
  userId: string,
  onUpdate: (movies: HomeModel[]) => void,
  onError: (error: Error) => void
) => {
  const favouritesRef = ref(db, `favourites/${userId}`);
  
  const unsubscribe = onValue(
    favouritesRef,
    (snapshot) => {
      if (snapshot.exists()) {
        const data = snapshot.val();
        onUpdate(Object.values(data) as HomeModel[]);
      } else {
        onUpdate([]);
      }
    },
    (error) => {
      onError(error);
    }
  );

  return unsubscribe;
};
