// =========================================
// FREEINCOM PROJECT
// COMPONENT : DASHBOARD TOPBAR
// =========================================

export default function Topbar() {
  return (
    <header className="flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl px-8 py-5">

      {/* ===========================
          Search Box
      =========================== */}

      <input
        type="text"
        placeholder="Search..."
        className="bg-slate-800 px-5 py-3 rounded-xl w-80 outline-none border border-slate-700 focus:border-purple-500"
      />

      {/* ===========================
          Right Side
      =========================== */}

      <div className="flex items-center gap-6">

        {/* Balance */}

        <div className="text-right">

          <p className="text-slate-400 text-sm">
            Available Balance
          </p>

          <h3 className="text-green-400 font-bold">
            $128.40
          </h3>

        </div>

        {/* Notification */}

        <button className="bg-slate-800 p-3 rounded-xl hover:bg-slate-700 transition">
          🔔
        </button>

        {/* User */}

        <div className="flex items-center gap-3">

          <div className="w-12 h-12 rounded-full bg-purple-600 flex items-center justify-center text-xl font-bold">
            M
          </div>

          <div>

            <h4 className="font-semibold">
              Mehedi
            </h4>

            <p className="text-sm text-slate-400">
              Premium Member
            </p>

          </div>

        </div>

      </div>

    </header>
  );
}