import { Link } from "react-router-dom";
import { ArrowRight, Play, CheckCircle, Star } from "lucide-react";

export default function LandingHero() {
  return (
    <section className="relative min-h-screen overflow-hidden bg-slate-950 text-white">

      {/* Background Glow */}
      <div className="absolute top-20 left-0 h-72 w-72 rounded-full bg-emerald-500/20 blur-[120px]" />
      <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[150px]" />

      <div className="relative max-w-7xl mx-auto px-6 py-24 grid lg:grid-cols-2 gap-16 items-center">

        {/* LEFT */}

        <div>

          <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-5 py-2 text-sm text-emerald-400">
            ⚡ Smart QR Ordering Platform
          </div>

          <h1 className="mt-8 text-5xl md:text-7xl font-black leading-tight">
            Restaurant
            <br />
            Ordering
            <br />
            <span className="text-emerald-400">
              Made Effortless.
            </span>
          </h1>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-400">
            Let customers scan a QR code, browse your digital menu,
            place orders instantly, and pay securely — all without
            waiting for a waiter.
          </p>

          <div className="mt-8 space-y-3">

            <div className="flex items-center gap-3 text-slate-300">
              <CheckCircle size={18} className="text-emerald-400" />
              No waiting for waiters
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <CheckCircle size={18} className="text-emerald-400" />
              Live order tracking
            </div>

            <div className="flex items-center gap-3 text-slate-300">
              <CheckCircle size={18} className="text-emerald-400" />
              Faster table turnover
            </div>

          </div>

          <div className="mt-10 flex flex-wrap gap-4">

            <Link
              to="/menu"
              className="flex items-center gap-2 rounded-xl bg-emerald-500 px-7 py-4 font-semibold transition hover:bg-emerald-600"
            >
              Try Live Demo
              <ArrowRight size={18} />
            </Link>

            <button className="flex items-center gap-2 rounded-xl border border-slate-700 bg-slate-900 px-7 py-4 font-semibold hover:bg-slate-800">
              <Play size={18} />
              Watch Demo
            </button>

          </div>

          <div className="mt-14 flex gap-12">

            <div>
              <h2 className="text-3xl font-bold text-emerald-400">
                120+
              </h2>
              <p className="text-slate-500">
                Restaurants
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-emerald-400">
                15K+
              </h2>
              <p className="text-slate-500">
                Orders
              </p>
            </div>

            <div>
              <h2 className="text-3xl font-bold text-emerald-400">
                4.9
              </h2>
              <p className="flex items-center gap-1 text-slate-500">
                <Star size={15} fill="gold" color="gold" />
                Rating
              </p>
            </div>

          </div>

        </div>

        {/* RIGHT */}

        <div className="relative flex justify-center">

          {/* Floating Card */}
          <div className="absolute -left-6 top-24 rounded-2xl border border-slate-700 bg-slate-900/90 backdrop-blur px-5 py-4 shadow-xl">

            <p className="text-xs text-slate-400">
              Today's Revenue
            </p>

            <h2 className="mt-1 text-2xl font-bold text-emerald-400">
              ₹12,540
            </h2>

          </div>

          {/* Floating Card */}

          <div className="absolute -right-8 bottom-28 rounded-2xl border border-slate-700 bg-slate-900/90 backdrop-blur px-5 py-4 shadow-xl">

            <p className="text-sm text-emerald-400">
              ✓ Order Received
            </p>

            <p className="text-xs text-slate-400 mt-1">
              Table 12
            </p>

          </div>

          {/* PHONE */}

          <div className="w-[350px] rounded-[42px] border border-slate-700 bg-gradient-to-b from-slate-900 to-slate-950 p-5 shadow-[0_0_80px_rgba(16,185,129,0.15)]">

            <div className="space-y-4">

              <div className="rounded-2xl bg-slate-800 p-4">

                <h3 className="font-semibold">
                  Paneer Butter Masala
                </h3>

                <p className="text-sm text-slate-400">
                  ₹390
                </p>

              </div>

              <div className="rounded-2xl bg-slate-800 p-4">

                <h3 className="font-semibold">
                  Chicken Biryani
                </h3>

                <p className="text-sm text-slate-400">
                  ₹420
                </p>

              </div>

              <div className="rounded-2xl bg-slate-800 p-4">

                <h3 className="font-semibold">
                  Cold Coffee
                </h3>

                <p className="text-sm text-slate-400">
                  ₹130
                </p>

              </div>

              <div className="mt-10 rounded-xl bg-emerald-500 p-4 text-center font-bold text-slate-950">
                Place Order • ₹940
              </div>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}