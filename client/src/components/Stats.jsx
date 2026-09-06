// =========================================
// FREEINCOM PROJECT
// COMPONENT : STATISTICS SECTION
// =========================================

export default function Stats() {

    const stats = [
        {
            number: "25K+",
            title: "Users",
            color: "text-purple-500",
        },
        {
            number: "$120K",
            title: "Paid",
            color: "text-green-400",
        },
        {
            number: "15+",
            title: "Offerwalls",
            color: "text-yellow-400",
        },
        {
            number: "24/7",
            title: "Support",
            color: "text-cyan-400",
        },
    ];

    return (

        <section className="max-w-7xl mx-auto px-8 py-24">

            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">

                {stats.map((item, index) => (

                    <div
                        key={index}
                        className="bg-slate-900 border border-slate-800 rounded-3xl p-8 text-center hover:border-purple-500 transition duration-300"
                    >

                        <h2 className={`text-5xl font-bold ${item.color}`}>
                            {item.number}
                        </h2>

                        <p className="mt-3 text-slate-400">
                            {item.title}
                        </p>

                    </div>

                ))}

            </div>

        </section>

    );
}