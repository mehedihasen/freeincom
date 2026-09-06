// =====================================
// FREEINCOM PROJECT
// COMPONENT : Latest Offers
// =====================================

export default function LatestOffers() {
  return (
    <section className="mt-10">

      {/* ==============================
            Section Title
      ============================== */}

      <div className="flex justify-between items-center mb-6">

        <h2 className="text-2xl font-bold">
          Latest Offers
        </h2>

        <button className="bg-purple-600 px-4 py-2 rounded-lg hover:bg-purple-700">
          View All
        </button>

      </div>

      {/* ==============================
            Offers Table
      ============================== */}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl overflow-hidden">

        <table className="w-full">

          {/* Table Header */}

          <thead className="bg-slate-800">

            <tr>

              <th className="text-left p-4">Offer</th>

              <th className="text-left p-4">Offerwall</th>

              <th className="text-left p-4">Reward</th>

              <th className="text-left p-4">Status</th>

              <th className="text-left p-4">Action</th>

            </tr>

          </thead>

          {/* Table Body */}

          <tbody>

            <tr className="border-t border-slate-800">

              <td className="p-4">Install TikTok</td>

              <td className="p-4">CPX Research</td>

              <td className="p-4 text-green-400">+350 Coins</td>

              <td className="p-4">
                <span className="text-yellow-400">
                  Available
                </span>
              </td>

              <td className="p-4">
                <button className="bg-purple-600 px-4 py-2 rounded-lg">
                  Start
                </button>
              </td>

            </tr>

            <tr className="border-t border-slate-800">

              <td className="p-4">Play Game</td>

              <td className="p-4">BitLabs</td>

              <td className="p-4 text-green-400">+700 Coins</td>

              <td className="p-4">
                <span className="text-yellow-400">
                  Available
                </span>
              </td>

              <td className="p-4">
                <button className="bg-purple-600 px-4 py-2 rounded-lg">
                  Start
                </button>
              </td>

            </tr>

            <tr className="border-t border-slate-800">

              <td className="p-4">Survey</td>

              <td className="p-4">RevU</td>

              <td className="p-4 text-green-400">+520 Coins</td>

              <td className="p-4">
                <span className="text-green-400">
                  New
                </span>
              </td>

              <td className="p-4">
                <button className="bg-purple-600 px-4 py-2 rounded-lg">
                  Start
                </button>
              </td>

            </tr>

            <tr className="border-t border-slate-800">

              <td className="p-4">App Download</td>

              <td className="p-4">Torox</td>

              <td className="p-4 text-green-400">+1100 Coins</td>

              <td className="p-4">
                <span className="text-green-400">
                  Hot
                </span>
              </td>

              <td className="p-4">
                <button className="bg-purple-600 px-4 py-2 rounded-lg">
                  Start
                </button>
              </td>

            </tr>

          </tbody>

        </table>

      </div>

    </section>
  );
}