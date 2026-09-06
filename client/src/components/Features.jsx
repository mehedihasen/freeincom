// =========================================
// FREEINCOM PROJECT
// COMPONENT : FEATURES SECTION
// =========================================

export default function Features() {
  return (
    <>
      {/* =====================================
          FEATURES SECTION
          Why Choose FreeIncom
      ====================================== */}

      <section className="max-w-7xl mx-auto px-8 py-20">

        {/* ---------- Section Title ---------- */}

        <div className="text-center mb-16">

          <span className="text-purple-400 font-semibold">
            WHY CHOOSE US
          </span>

          <h2 className="text-5xl font-bold mt-4">
            Why Choose
            <span className="text-purple-500">
              {" "}FreeIncom
            </span>
          </h2>

          <p className="text-slate-400 mt-6 max-w-2xl mx-auto">
            Join thousands of users who earn rewards every day
            through trusted offerwall partners.
          </p>

        </div>

        {/* ---------- Feature Cards ---------- */}

        <div className="grid md:grid-cols-3 gap-8">

          {/* Card 1 */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-purple-500 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">
              🎯
            </div>

            <h3 className="text-2xl font-bold">
              Complete Offers
            </h3>

            <p className="text-slate-400 mt-4 leading-8">
              Complete surveys, install apps and finish simple
              tasks to earn coins.
            </p>

          </div>

          {/* Card 2 */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-purple-500 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">
              ⚡
            </div>

            <h3 className="text-2xl font-bold">
              Instant Rewards
            </h3>

            <p className="text-slate-400 mt-4 leading-8">
              Rewards are credited automatically after
              successful offer completion.
            </p>

          </div>

          {/* Card 3 */}

          <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 hover:border-purple-500 hover:-translate-y-2 transition duration-300">

            <div className="text-5xl mb-6">
              💳
            </div>

            <h3 className="text-2xl font-bold">
              Fast Withdraw
            </h3>

            <p className="text-slate-400 mt-4 leading-8">
              Withdraw your earnings using multiple payment
              methods quickly and securely.
            </p>

          </div>

        </div>

      </section>
    </>
  );
}