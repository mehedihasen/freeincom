import { Link, NavLink } from "react-router-dom";

export default function Navbar() {
  const navItem =
    "text-slate-300 hover:text-purple-400 transition font-medium";

  return (
    <header className="sticky top-0 z-50 bg-slate-950/90 backdrop-blur border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-4">

        {/* Logo */}
        <Link to="/" className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl bg-purple-600 flex items-center justify-center text-white font-bold text-xl">
            FI
          </div>

          <div>
            <h1 className="text-2xl font-bold text-white">
              Free<span className="text-purple-500">Incom</span>
            </h1>

            <p className="text-xs text-slate-400">
              Earn • Rewards • Cash
            </p>
          </div>
        </Link>

        {/* Menu */}
        <nav className="hidden lg:flex items-center gap-8">
          <NavLink to="/" className={navItem}>
            Home
          </NavLink>

          <NavLink to="/offerwalls" className={navItem}>
            Offerwalls
          </NavLink>

          <NavLink to="/leaderboard" className={navItem}>
            Leaderboard
          </NavLink>

          <NavLink to="/rewards" className={navItem}>
            Rewards
          </NavLink>

          <NavLink to="/blog" className={navItem}>
            Blog
          </NavLink>
        </nav>

        {/* Buttons */}
        <div className="flex gap-3">

          <Link
            to="/login"
            className="border border-slate-700 px-5 py-2 rounded-xl hover:border-purple-500 transition"
          >
            Login
          </Link>

          <Link
            to="/register"
            className="bg-purple-600 hover:bg-purple-700 transition px-5 py-2 rounded-xl"
          >
            Register
          </Link>

        </div>

      </div>
    </header>
  );
}