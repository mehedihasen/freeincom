// =========================================
// FREEINCOM PROJECT
// COMPONENT : FAQ SECTION
// =========================================

export default function Faq() {

  const faqs = [
    {
      question: "Is FreeIncom free to use?",
      answer: "Yes. Creating an account and completing offers is completely free."
    },
    {
      question: "How do I earn money?",
      answer: "Complete surveys, install apps and finish offers from our partners."
    },
    {
      question: "When can I withdraw?",
      answer: "Once you reach the minimum withdrawal amount, you can request a payout."
    },
    {
      question: "Which countries are supported?",
      answer: "Offer availability depends on your country. More countries will be supported over time."
    }
  ];

  return (

    <section className="max-w-6xl mx-auto px-8 py-24">

      {/* ===========================
            SECTION TITLE
      =========================== */}

      <div className="text-center mb-14">

        <span className="text-purple-500 uppercase font-semibold">
          FAQ
        </span>

        <h2 className="text-4xl font-bold mt-3">
          Frequently Asked Questions
        </h2>

      </div>

      {/* ===========================
            FAQ LIST
      =========================== */}

      <div className="space-y-5">

        {faqs.map((faq, index) => (

          <div
            key={index}
            className="bg-slate-900 border border-slate-800 rounded-2xl p-6"
          >

            <h3 className="text-xl font-semibold">
              {faq.question}
            </h3>

            <p className="text-slate-400 mt-3">
              {faq.answer}
            </p>

          </div>

        ))}

      </div>

    </section>

  );
}