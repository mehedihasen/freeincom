const partners = [
  "RevU",
  "CPX Research",
  "Torox",
  "BitLabs",
  "AdGate",
  "Lootably",
  "TimeWall",
  "Ayet Studios",
];

export default function OfferwallPartners() {
  return (
    <section className="max-w-7xl mx-auto px-8 py-24">

      <h2 className="text-4xl font-bold text-center text-white">
        Trusted Offerwall Partners
      </h2>

      <p className="text-slate-400 text-center mt-3">
        Complete surveys, download apps and earn rewards from trusted partners.
      </p>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-14">

        {partners.map((partner) => (

          <div
            key={partner}
            className="bg-slate-900 border border-slate-800 rounded-2xl h-32 flex items-center justify-center hover:border-purple-500 transition duration-300"
          >

            <h3 className="text-xl font-bold text-purple-400">
              {partner}
            </h3>

          </div>

        ))}

      </div>

    </section>
  );
}