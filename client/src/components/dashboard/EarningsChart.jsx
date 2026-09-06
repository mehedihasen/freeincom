// =====================================
// FREEINCOM PROJECT
// COMPONENT : Earnings Chart
// =====================================

export default function EarningsChart() {
  return (
    <section className="mt-10">

      {/* ==============================
            Section Title
      ============================== */}

      <h2 className="text-2xl font-bold mb-6">
        Earnings Overview
      </h2>

      {/* ==============================
            Chart Card
      ============================== */}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

        {/* Header */}

        <div className="flex justify-between items-center mb-8">

          <div>
            <h3 className="text-xl font-semibold">
              Last 7 Days Earnings
            </h3>

            <p className="text-slate-400 mt-1">
              Total Earned: $128.40
            </p>
          </div>

          <button className="bg-purple-600 px-4 py-2 rounded-lg">
            This Week
          </button>

        </div>

        {/* Fake Chart */}

        <div className="h-72 flex items-end justify-between gap-3">

          <div className="w-full bg-purple-600 rounded-t-xl h-20"></div>

          <div className="w-full bg-purple-600 rounded-t-xl h-36"></div>

          <div className="w-full bg-purple-600 rounded-t-xl h-28"></div>

          <div className="w-full bg-purple-600 rounded-t-xl h-48"></div>

          <div className="w-full bg-purple-600 rounded-t-xl h-32"></div>

          <div className="w-full bg-purple-600 rounded-t-xl h-56"></div>

          <div className="w-full bg-purple-600 rounded-t-xl h-44"></div>

        </div>

        {/* Days */}

        <div className="grid grid-cols-7 mt-4 text-center text-slate-400">

          <span>Mon</span>
          <span>Tue</span>
          <span>Wed</span>
          <span>Thu</span>
          <span>Fri</span>
          <span>Sat</span>
          <span>Sun</span>

        </div>

      </div>

    </section>
  );
}