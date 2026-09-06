export default function Testimonials() {
  const reviews = [
    {
      name: "Michael Johnson",
      country: "USA",
      earning: "$532",
      review:
        "The best offerwall website I've ever used. Payments are always fast.",
    },
    {
      name: "Sarah Williams",
      country: "Canada",
      earning: "$780",
      review:
        "I completed surveys for a week and withdrew my earnings without any problems.",
    },
    {
      name: "David Smith",
      country: "United Kingdom",
      earning: "$1,240",
      review:
        "Very clean dashboard, trusted partners and instant rewards.",
    },
  ];

  return (
    <section className="max-w-6xl mx-auto px-8 py-24">

      {/* ===== Testimonials Section ===== */}

      <div className="text-center mb-14">

        <span className="text-purple-500 uppercase text-sm font-semibold">
          Testimonials
        </span>

        <h2 className="text-4xl font-bold mt-3">
          What Our Users Say
        </h2>

        <p className="text-slate-400 mt-4">
          Thousands of users trust FreeIncom every day.
        </p>

      </div>

      {/* Review Cards */}

      <div className="grid md:grid-cols-3 gap-6">

        {reviews.map((user, index) => (

          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6 hover:border-purple-500 duration-300"
          >

            <div className="text-yellow-400 text-xl">
              ⭐⭐⭐⭐⭐
            </div>

            <p className="text-slate-300 mt-5">
              "{user.review}"
            </p>

            <div className="mt-8">

              <h3 className="font-bold">
                {user.name}
              </h3>

              <p className="text-slate-400 text-sm">
                {user.country}
              </p>

              <p className="text-green-400 font-bold mt-3">
                Earned {user.earning}
              </p>

            </div>

          </div>

        ))}

      </div>

    </section>
  );
}