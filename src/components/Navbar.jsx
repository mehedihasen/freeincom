import { Link } from "react-router-dom";
import logo from "../assets/logo.png";

export default function Navbar() {
  return (
    <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800">

      <Link to="/" className="flex items-center gap-3">
        <img
          src={logo}
          alt="FreeIncom"
          className="w-12 h-12"
        />

        <span className="text-2xl font-bold text-white">
          FreeIncom
        </span>
      </Link>

      <div className="flex gap-4">
        <Link
          to="/login"
          className="px-5 py-2 border border-slate-700 rounded-lg"
        >
          Login
        </Link>

        <Link
          to="/register"
          className="bg-purple-600 px-5 py-2 rounded-lg"
        >
          Register
        </Link>
      </div>

    </nav>
  );
}