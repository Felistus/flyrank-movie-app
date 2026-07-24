import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { logoutUser } from "../pages/auth/login/LoginModel";

const Header = () => {
  const { user } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    const { error } = await logoutUser();

    if (!error) {
      navigate("/");
    }
  };

  return (
    <header className="border-b border-slate-800 bg-slate-900/90 px-4 py-4 shadow-sm shadow-black/20 backdrop-blur sm:px-6">
      <div className="mx-auto flex max-w-[2000px] flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="flex items-center gap-3 whitespace-nowrap">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-amber-500/20 text-lg font-semibold text-amber-400">
            M
          </div>
          <div className="flex items-center gap-1">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-400">
              Movie
            </p>
            <p className="text-base font-semibold text-white">App</p>
          </div>
        </div>

        <nav className="flex items-center gap-4 text-sm font-medium text-slate-300">
          <Link to="/" className="transition hover:text-white">
            Home
          </Link>
          <Link to="/favourites" className="transition hover:text-white">
            Favourites
          </Link>
          {user ? (
            <button
              type="button"
              onClick={handleLogout}
              className="cursor-pointer transition hover:text-white"
            >
              Logout
            </button>
          ) : (
            <Link to="/login" className="transition hover:text-white">
              Login
            </Link>
          )}
        </nav>

        <form className="flex items-center gap-2 rounded-full border border-slate-700 bg-slate-800/80 px-3 py-2">
          <input
            type="text"
            placeholder="Search"
            className="w-32 bg-transparent text-sm text-slate-100 outline-none placeholder:text-slate-400 sm:w-44"
          />
          <button
            type="button"
            className="rounded-full bg-amber-500 px-3 py-1.5 text-sm font-medium text-slate-950 transition hover:bg-amber-400"
          >
            Search
          </button>
        </form>
      </div>
    </header>
  );
};

export default Header;
