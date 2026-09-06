// =========================================
// FREEINCOM PROJECT
// COMPONENT : DASHBOARD STATS CARDS
// =========================================

export default function StatsCards() {

  const stats = [

    {
      title: "Today's Earnings",
      value: "$12.35",
      color: "text-green-400",
    },

    {
      title: "Total Earnings",
      value: "$458.20",
      color: "text-purple-500",
    },

    {
      title: "Completed Offers",
      value: "127",
      color: "text-cyan-400",
    },

    {
      title: "Pending Rewards",
      value: "4",
      color: "text-yellow-400",
    },

  ];

  return (

    <section className="mt-10">

      {/* ===========================
          Stats Cards
      =========================== */}

      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6">

        {stats.map((item) => (

          <div
            key={item.title}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-purple-500 duration-300"
          >

            <p className="text-slate-400">
              {item.title}
            </p>

            <h2 className={`text-4xl font-bold mt-4 ${item.color}`}>
              {item.value}
            </h2>

          </div>

        ))}

      </div>

    </section>

  );

}