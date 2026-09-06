/* ===========================================
            FREEINCOM PROJECT
          COMPONENT : HERO SECTION
=========================================== */

export default function Hero() {
  return (
    <>
      {/* ===========================
            HERO SECTION
      =========================== */}

      <section className="max-w-7xl mx-auto px-8 py-24 grid lg:grid-cols-2 gap-14 items-center">

        {/* ===========================
              LEFT CONTENT
        =========================== */}

        <div>

          <span className="bg-purple-600/20 text-purple-400 px-4 py-2 rounded-full text-sm">
            💰 Trusted Rewards Platform
          </span>

          <h1 className="text-6xl lg:text-7xl font-bold leading-tight mt-8">
            Complete Offers
            <br />
            Earn
            <span className="text-purple-500"> Real Money</span>
          </h1>

          <p className="mt-8 text-slate-400 text-xl leading-9">
            Complete surveys, install apps and finish simple
            tasks from trusted partners.
            Earn coins and withdraw instantly.
          </p>

          {/* CTA Buttons */}

          <div className="mt-10 flex gap-5">

            <button className="bg-purple-600 hover:bg-purple-700 transition px-8 py-4 rounded-xl font-semibold">
              Start Earning
            </button>

            <button className="border border-slate-700 hover:border-purple-500 transition px-8 py-4 rounded-xl">
              Learn More
            </button>

          </div>

        </div>

        {/* ===========================
              RIGHT DASHBOARD CARD
        =========================== */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-2xl">

          <p className="text-slate-400">
            Today's Earnings
          </p>

          <h2 className="text-6xl font-bold text-purple-500 mt-4">
            $125.40
          </h2>

          <div className="mt-10 space-y-5">

            <div className="flex justify-between">
              <span>Surveys</span>
              <span>12</span>
            </div>

            <div className="flex justify-between">
              <span>Offers</span>
              <span>8</span>
            </div>

            <div className="flex justify-between">
              <span>Referrals</span>
              <span>3</span>
            </div>

            <div className="flex justify-between">
              <span>Conversion Rate</span>
              <span className="text-green-400">
                96%
              </span>
            </div>

          </div>

        </div>

      </section>

    </>
  );
}