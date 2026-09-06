// =========================================
// FREEINCOM PROJECT
// COMPONENT : DASHBOARD SIDEBAR
// =========================================

const menuItems = [
  {
    icon: "🏠",
    title: "Dashboard",
  },
  {
    icon: "🎯",
    title: "Offerwalls",
  },
  {
    icon: "💰",
    title: "My Earnings",
  },
  {
    icon: "💳",
    title: "Withdraw",
  },
  {
    icon: "👥",
    title: "Referrals",
  },
  {
    icon: "🏆",
    title: "Leaderboard",
  },
  {
    icon: "⚙️",
    title: "Settings",
  },
];

export default function Sidebar() {
  return (
    <aside className="w-72 bg-slate-900 border-r border-slate-800 min-h-screen p-6">

      {/* ===========================
          Logo
      =========================== */}

      <h1 className="text-3xl font-bold text-purple-500 mb-10">
        FreeIncom
      </h1>

      {/* ===========================
          Navigation Menu
      =========================== */}

      <nav>

        {menuItems.map((item) => (

          <div
            key={item.title}
            className="flex items-center gap-4 p-4 rounded-xl hover:bg-slate-800 cursor-pointer transition mb-2"
          >

            <span className="text-2xl">
              {item.icon}
            </span>

            <span className="text-lg">
              {item.title}
            </span>

          </div>

        ))}

      </nav>

      {/* ===========================
          Logout Button
      =========================== */}

      <button className="w-full mt-10 bg-red-500 hover:bg-red-600 transition rounded-xl py-3">
        Logout
      </button>

    </aside>
  );
}