import MovieCard from "../../components/MovieCard";
import { useHomeViewModel } from "./useHomeViewModel";

const HomeView = () => {
  const { loading, error, movies } = useHomeViewModel();

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-10 text-slate-100">
      <section className="w-full max-w-[2000px] rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl shadow-black/30">
        <p className="mb-3 text-sm uppercase tracking-[0.3em] text-slate-400">
          OMDb Movie Results
        </p>

        {loading && <p className="text-lg text-slate-300">Loading movies...</p>}

        {error && <p className="text-lg text-rose-400">{error}</p>}

        {!loading && !error && movies.length === 0 && (
          <p className="text-lg text-slate-300">No movies found.</p>
        )}

        <div className="mt-6 grid gap-6 grid-cols-1 sm:grid-cols-2 lg:grid-cols-6">
          {movies.map((movie) => (
            <MovieCard key={crypto.randomUUID()} movie={movie} />
          ))}
        </div>
      </section>
    </main>
  );
};

export default HomeView;
