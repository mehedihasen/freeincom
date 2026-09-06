// =========================================
// FREEINCOM PROJECT
// PAGE : LOGIN
// =========================================

export default function Login() {
  return (
    <div className="min-h-screen bg-slate-950 flex items-center justify-center px-6">

      {/* ===========================
          Login Card
      =========================== */}

      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8">

        {/* Logo */}

        <h1 className="text-4xl font-bold text-center text-purple-500">
          FreeIncom
        </h1>

        <p className="text-center text-slate-400 mt-3">
          Welcome Back 👋
        </p>

        {/* Login Form */}

        <form className="mt-8 space-y-5">

          {/* Email */}

          <div>

            <label className="text-slate-300">
              Email Address
            </label>

            <input
              type="email"
              placeholder="example@email.com"
              className="w-full mt-2 p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-purple-500"
            />

          </div>

          {/* Password */}

          <div>

            <label className="text-slate-300">
              Password
            </label>

            <input
              type="password"
              placeholder="********"
              className="w-full mt-2 p-3 rounded-xl bg-slate-800 border border-slate-700 outline-none focus:border-purple-500"
            />

          </div>

          {/* Remember */}

          <div className="flex justify-between text-sm">

            <label className="flex items-center gap-2">

              <input type="checkbox" />

              Remember me

            </label>

            <a href="#" className="text-purple-400">
              Forgot Password?
            </a>

          </div>

          {/* Button */}

          <button
            className="w-full bg-purple-600 hover:bg-purple-700 transition py-3 rounded-xl font-semibold"
          >
            Login
          </button>

        </form>

        {/* Register */}

        <p className="text-center text-slate-400 mt-8">

          Don't have an account?

          <span className="text-purple-400 cursor-pointer ml-2">
            Register
          </span>

        </p>

      </div>

    </div>
  );
}