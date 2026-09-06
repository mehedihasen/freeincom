export default function HowItWorks() {
  const steps = [
    {
      number: "01",
      title: "Create Account",
      desc: "Sign up for free and verify your email.",
    },
    {
      number: "02",
      title: "Complete Offers",
      desc: "Finish surveys, apps and simple tasks.",
    },
    {
      number: "03",
      title: "Earn Coins",
      desc: "Coins are added instantly after completion.",
    },
    {
      number: "04",
      title: "Withdraw Cash",
      desc: "Cash out via PayPal, Crypto or Gift Cards.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-8 py-24">

      {/* Section Title */}

      <div className="text-center mb-14">

        <span className="text-purple-500 font-semibold uppercase text-sm">
          How It Works
        </span>

        <h2 className="text-4xl font-bold mt-3">
          Start Earning in 4 Easy Steps
        </h2>

        <p className="text-slate-400 mt-4">
          Complete simple tasks and get paid instantly.
        </p>

      </div>

      {/* Steps */}

      <div className="grid md:grid-cols-4 gap-6">

        {steps.map((step) => (

          <div
            key={step.number}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-purple-500 duration-300"
          >

            <div className="text-4xl font-bold text-purple-500 mb-6">
              {step.number}
            </div>

            <h3 className="text-xl font-semibold mb-3">
              {step.title}
            </h3>

            <p className="text-slate-400">
              {step.desc}
            </p>

          </div>

        ))}

      </div>

    </section>
  );
}