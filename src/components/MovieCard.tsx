import { useState } from "react";
import { useNavigate } from "react-router-dom";
import type { HomeModel } from "../types/home";
import {
  addMovieToFavourites,
  removeMovieFromFavourites,
} from "../services/utils";
import { useIsMovieFavourite } from "../hooks/useIsMovieFavourite";
import { useAuth } from "../hooks/useAuth";

interface MovieCardProps {
  movie: HomeModel;
}

const MovieCard = ({ movie }: MovieCardProps) => {
  const { user } = useAuth();
  const [isSaving, setIsSaving] = useState(false);
  const isFavourite = useIsMovieFavourite(movie.imdbID, user?.uid);
  const navigate = useNavigate();

  const handleFavourite = () => {
    if (!user) {
      navigate("/login");
      return;
    }

    if (isFavourite) {
      removeMovieFromFavourites(user.uid, movie.imdbID, setIsSaving);
    } else {
      addMovieToFavourites(user.uid, movie, setIsSaving);
    }
  };

  return (
    <article className="flex flex-col justify-between rounded-xl border border-slate-800 bg-slate-950/60 p-4">
      <div>
        {movie.poster && (
          <img
            src={movie.poster}
            alt={movie.title}
            className="h-56 w-full rounded-lg object-cover"
          />
        )}
        <h2 className="mt-4 text-xl font-semibold text-white">{movie.title}</h2>
        <p className="mt-1 text-sm uppercase tracking-[0.2em] text-slate-400">
          {movie.year}
        </p>
        <p className="mt-3 text-sm text-slate-300 uppercase">{movie.type}</p>
      </div>
      <button
        type="button"
        onClick={handleFavourite}
        disabled={isSaving}
        className={`mt-4 w-full rounded-lg border px-3 py-2 text-sm font-medium transition ${
          isSaving
            ? "cursor-not-allowed border-slate-700 bg-slate-800/50 text-slate-500"
            : isFavourite
              ? "cursor-pointer border-rose-500/30 bg-rose-500/10 text-rose-400 hover:bg-rose-500 hover:text-white"
              : "cursor-pointer border-amber-500/30 bg-amber-500/10 text-amber-400 hover:bg-amber-500 hover:text-slate-950"
        }`}
      >
        {isSaving
          ? "Saving..."
          : isFavourite
            ? "Remove Favourite"
            : "Favourite"}
      </button>
    </article>
  );
};

export default MovieCard;
