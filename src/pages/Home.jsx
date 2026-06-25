export default function Home() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">

      <section className="max-w-6xl mx-auto px-8 py-24 grid md:grid-cols-2 gap-10 items-center">

        {/* Left Side */}
        <div>
          <h1 className="text-6xl font-bold">
            Complete Offers
            <br />
            Earn Rewards
          </h1>

          <p className="mt-6 text-slate-400 text-xl">
            Complete surveys, apps and tasks.
            Earn coins and withdraw your rewards.
          </p>

          <div className="mt-8 flex gap-4">
            <button className="bg-purple-600 px-6 py-3 rounded-xl">
              Get Started
            </button>

            <button className="border border-slate-700 px-6 py-3 rounded-xl">
              Learn More
            </button>
          </div>
        </div>

        {/* Right Side Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8">

          <h3 className="text-slate-400">
            Total Earnings
          </h3>

          <h1 className="text-5xl font-bold mt-3 text-purple-500">
            $125.40
          </h1>

          <div className="mt-8 space-y-4">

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

          </div>

        </div>

      </section>
      <section className="max-w-6xl mx-auto px-8 pb-20">

  <h2 className="text-3xl font-bold mb-8">
    Why Choose FreeIncom?
  </h2>

  <div className="grid md:grid-cols-3 gap-6">

    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
      <h3 className="text-xl font-semibold">
        Complete Offers
      </h3>
      <p className="mt-3 text-slate-400">
        Earn coins by completing surveys and tasks.
      </p>
    </div>

    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
      <h3 className="text-xl font-semibold">
        Instant Rewards
      </h3>
      <p className="mt-3 text-slate-400">
        Receive rewards automatically after completion.
      </p>
    </div>

    <div className="bg-slate-900 p-6 rounded-2xl border border-slate-800">
      <h3 className="text-xl font-semibold">
        Fast Withdraw
      </h3>
      <p className="mt-3 text-slate-400">
        Convert your earnings into real payouts.
      </p>
    </div>

  </div>

</section>

    </div>
  );
}