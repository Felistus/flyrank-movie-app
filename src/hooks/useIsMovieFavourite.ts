import { useState, useEffect } from "react";
import { ref, query, orderByChild, equalTo, onValue } from "firebase/database";
import { db } from "../config/firebase";

export const useIsMovieFavourite = (imdbID: string, userId?: string) => {
  const [isFavourite, setIsFavourite] = useState(false);

  useEffect(() => {
    if (!userId) {
      return;
    }

    const favRef = query(
      ref(db, `favourites/${userId}`),
      orderByChild("imdbID"),
      equalTo(imdbID)
    );
    const unsubscribe = onValue(favRef, (snapshot) => {
      setIsFavourite(snapshot.exists());
    });
    return () => unsubscribe();
  }, [imdbID, userId]);

  return userId ? isFavourite : false;
};
