export default function Home() {
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-4xl mx-auto px-6 pt-24 pb-20 text-center">
        <span className="inline-block bg-[#58a6ff]/10 text-[#58a6ff] text-xs font-semibold uppercase tracking-widest px-3 py-1 rounded-full mb-6 border border-[#58a6ff]/20">
          DevOps Training
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-6">
          Practice Incident Response<br />
          <span className="text-[#58a6ff]">Before the Real Crisis Hits</span>
        </h1>
        <p className="text-lg text-[#8b949e] max-w-2xl mx-auto mb-10">
          Realistic incident simulations for DevOps and SRE teams. Run guided drills, track team performance, and close the gaps before production does it for you.
        </p>
        <a
          href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold text-lg px-8 py-4 rounded-lg transition-colors duration-200"
        >
          Start Practicing — $45/mo
        </a>
        <p className="mt-4 text-sm text-[#8b949e]">Cancel anytime. No credit card required for trial.</p>

        <div className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6 text-left">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🚨</div>
            <h3 className="font-semibold text-white mb-2">Realistic Scenarios</h3>
            <p className="text-sm text-[#8b949e]">Database outages, cascading failures, DDoS attacks — scenarios modeled on real-world incidents.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">📊</div>
            <h3 className="font-semibold text-white mb-2">Team Metrics</h3>
            <p className="text-sm text-[#8b949e]">Track MTTD, MTTR, and decision quality across every drill to measure real improvement.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <div className="text-2xl mb-3">🔍</div>
            <h3 className="font-semibold text-white mb-2">Post-Incident Analysis</h3>
            <p className="text-sm text-[#8b949e]">Automated blameless postmortems with actionable recommendations after every exercise.</p>
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-md mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border-2 border-[#58a6ff] rounded-2xl p-8 text-center">
          <p className="text-[#58a6ff] font-semibold uppercase tracking-widest text-xs mb-4">Team Plan</p>
          <div className="text-5xl font-bold text-white mb-1">$45</div>
          <div className="text-[#8b949e] mb-6">per month</div>
          <ul className="text-left space-y-3 mb-8 text-sm">
            {[
              "Unlimited incident simulations",
              "Up to 10 team members",
              "50+ scenario templates",
              "Real-time collaboration mode",
              "Performance dashboards",
              "Automated postmortem reports"
            ].map((f) => (
              <li key={f} className="flex items-center gap-3">
                <span className="text-[#58a6ff] font-bold">✓</span>
                <span className="text-[#c9d1d9]">{f}</span>
              </li>
            ))}
          </ul>
          <a
            href={process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#"}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-bold py-3 rounded-lg transition-colors duration-200"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">How realistic are the scenarios?</h3>
            <p className="text-sm text-[#8b949e]">Scenarios are based on real-world incident patterns from public postmortems at companies like AWS, Google, and Cloudflare. Each one includes realistic alert noise, runbooks, and escalation paths.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">Can we run exercises asynchronously?</h3>
            <p className="text-sm text-[#8b949e]">Yes. Exercises can be run live with the whole team or asynchronously where each member works through the scenario independently. Both modes track the same metrics.</p>
          </div>
          <div className="bg-[#161b22] border border-[#30363d] rounded-xl p-6">
            <h3 className="font-semibold text-white mb-2">What if we need more than 10 team members?</h3>
            <p className="text-sm text-[#8b949e]">Reach out via the contact form after signing up. We offer custom enterprise plans for larger teams with SSO, audit logs, and dedicated support.</p>
          </div>
        </div>
      </section>

      <footer className="border-t border-[#30363d] text-center py-8 text-sm text-[#8b949e]">
        © {new Date().getFullYear()} Incident Response Simulator. All rights reserved.
      </footer>
    </main>
  )
}
