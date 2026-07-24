import { Route, Routes } from "react-router-dom";
import Header from "./components/Header";
import HomeView from "./pages/home/HomeView";
import FavouriteView from "./pages/favourite/FavouriteView";
import LoginView from "./pages/auth/login/LoginView";
import RegisterView from "./pages/auth/register/RegisterView";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      <Header />
      <Routes>
        <Route path="/" element={<HomeView />} />
        <Route path="/favourites" element={<ProtectedRoute><FavouriteView /></ProtectedRoute>} />
        <Route path="/login" element={<LoginView />} />
        <Route path="/register" element={<RegisterView />} />
      </Routes>
    </div>
  );
}

export default App;
