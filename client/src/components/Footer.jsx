// =========================================
// FREEINCOM PROJECT
// COMPONENT : FOOTER
// =========================================

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 mt-20">

      <div className="max-w-7xl mx-auto px-8 py-16">

        <div className="grid md:grid-cols-4 gap-10">

          {/* ================= Logo ================= */}

          <div>

            <h2 className="text-3xl font-bold text-purple-500">
              FreeIncom
            </h2>

            <p className="text-slate-400 mt-4 leading-7">
              Complete offers, earn rewards and withdraw your
              earnings safely from trusted partners.
            </p>

          </div>

          {/* ================= Quick Links ================= */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li className="hover:text-purple-400 cursor-pointer">Home</li>

              <li className="hover:text-purple-400 cursor-pointer">Offerwalls</li>

              <li className="hover:text-purple-400 cursor-pointer">Leaderboard</li>

              <li className="hover:text-purple-400 cursor-pointer">Rewards</li>

            </ul>

          </div>

          {/* ================= Company ================= */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Company
            </h3>

            <ul className="space-y-3 text-slate-400">

              <li className="hover:text-purple-400 cursor-pointer">About</li>

              <li className="hover:text-purple-400 cursor-pointer">Privacy Policy</li>

              <li className="hover:text-purple-400 cursor-pointer">Terms</li>

              <li className="hover:text-purple-400 cursor-pointer">Contact</li>

            </ul>

          </div>

          {/* ================= Social ================= */}

          <div>

            <h3 className="text-xl font-semibold mb-5">
              Follow Us
            </h3>

            <div className="flex gap-4 text-3xl">

              <span className="cursor-pointer hover:scale-110 transition">
                🌐
              </span>

              <span className="cursor-pointer hover:scale-110 transition">
                💬
              </span>

              <span className="cursor-pointer hover:scale-110 transition">
                ▶️
              </span>

              <span className="cursor-pointer hover:scale-110 transition">
                📘
              </span>

            </div>

          </div>

        </div>

        {/* ================= Copyright ================= */}

        <div className="border-t border-slate-800 mt-12 pt-8 text-center text-slate-500">

          © 2026 FreeIncom. All Rights Reserved.

        </div>

      </div>

    </footer>
  );
}