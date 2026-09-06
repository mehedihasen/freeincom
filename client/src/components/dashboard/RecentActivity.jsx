// =====================================
// FREEINCOM PROJECT
// COMPONENT : Recent Activity
// =====================================

export default function RecentActivity() {
  return (
    <section className="mt-10">

      {/* ==============================
            Section Title
      ============================== */}

      <h2 className="text-2xl font-bold mb-6">
        Recent Activity
      </h2>

      {/* ==============================
            Activity Card
      ============================== */}

      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

        <div className="space-y-5">

          {/* Activity 1 */}

          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-semibold">
                ✅ Offer Completed
              </h3>

              <p className="text-slate-400 text-sm">
                CPX Research Survey
              </p>
            </div>

            <span className="text-green-400 font-bold">
              +250 Coins
            </span>
          </div>

          {/* Activity 2 */}

          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-semibold">
                💰 Coins Earned
              </h3>

              <p className="text-slate-400 text-sm">
                BitLabs Offer
              </p>
            </div>

            <span className="text-green-400 font-bold">
              +800 Coins
            </span>
          </div>

          {/* Activity 3 */}

          <div className="flex justify-between items-center border-b border-slate-800 pb-4">
            <div>
              <h3 className="font-semibold">
                💵 Withdrawal
              </h3>

              <p className="text-slate-400 text-sm">
                PayPal Cashout
              </p>
            </div>

            <span className="text-red-400 font-bold">
              -$10.00
            </span>
          </div>

          {/* Activity 4 */}

          <div className="flex justify-between items-center">
            <div>
              <h3 className="font-semibold">
                👥 Referral Bonus
              </h3>

              <p className="text-slate-400 text-sm">
                Friend Joined
              </p>
            </div>

            <span className="text-green-400 font-bold">
              +500 Coins
            </span>
          </div>

        </div>

      </div>

    </section>
  );
}