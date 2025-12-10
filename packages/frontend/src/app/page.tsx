import Link from "next/link";

export default function LandingPage() {
  return (
    <main className="max-w-6xl mx-auto px-6 py-16 space-y-16">
      <section className="text-center space-y-6">
        <p className="text-sm font-semibold text-emerald-300">Agent Arena • IQAI + OpenMind + EwhaChain</p>
        <h1 className="text-5xl md:text-6xl font-bold tracking-tight">
          Send money globally. <span className="text-emerald-400">Earn yield</span> while it moves.
        </h1>
        <p className="text-lg text-slate-300 max-w-2xl mx-auto">
          FX-Sage routes USDC/FRAX through Frax + Curve on Fraxtal, hedges FX into KRWQ, and pays out automatically.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link href="/send" className="px-6 py-3 rounded-lg bg-emerald-500 text-black font-semibold shadow-lg">
            Start now
          </Link>
          <Link href="/dashboard" className="px-6 py-3 rounded-lg border border-slate-700 text-slate-200">
            View dashboard
          </Link>
        </div>
        <div className="flex flex-wrap items-center justify-center gap-4 text-sm text-slate-400">
          <span>Built for Frax Finance</span>
          <span>•</span>
          <span>KRWQ settlement</span>
          <span>•</span>
          <span>ATP deployable (IQAI ADK-TS)</span>
        </div>
      </section>
    </main>
  );
}

