// =====================================
// FREEINCOM PROJECT
// COMPONENT : QUICK ACTIONS
// =====================================

export default function QuickActions() {

  const actions = [

    {
      title: "Start Offers",
      description: "Complete offers and earn rewards.",
      icon: "🚀",
      color: "bg-purple-600",
    },

    {
      title: "Withdraw",
      description: "Cash out your available balance.",
      icon: "💰",
      color: "bg-green-600",
    },

    {
      title: "Invite Friends",
      description: "Earn referral commissions.",
      icon: "👥",
      color: "bg-blue-600",
    },

    {
      title: "Settings",
      description: "Manage your account.",
      icon: "⚙️",
      color: "bg-orange-600",
    },

  ];

  return (

    <section className="mt-10">

      {/* ==============================
            Section Title
      ============================== */}

      <h2 className="text-2xl font-bold mb-6">
        Quick Actions
      </h2>

      {/* ==============================
            Action Cards
      ============================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {actions.map((action) => (

          <div
            key={action.title}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-purple-500 hover:-translate-y-1 transition duration-300 cursor-pointer"
          >

            <div
              className={`${action.color} w-14 h-14 rounded-xl flex items-center justify-center text-3xl`}
            >
              {action.icon}
            </div>

            <h3 className="text-xl font-bold mt-6">
              {action.title}
            </h3>

            <p className="text-slate-400 mt-3">
              {action.description}
            </p>

          </div>

        ))}

      </div>

    </section>

  );
}