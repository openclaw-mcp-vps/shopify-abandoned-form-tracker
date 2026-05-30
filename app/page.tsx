export default function Home() {
  const checkoutUrl = process.env.NEXT_PUBLIC_LS_CHECKOUT_URL || "#";
  return (
    <main className="min-h-screen bg-[#0d1117] text-[#c9d1d9]">
      {/* Hero */}
      <section className="max-w-3xl mx-auto px-6 pt-24 pb-16 text-center">
        <span className="inline-block mb-4 px-3 py-1 rounded-full bg-[#161b22] border border-[#30363d] text-xs text-[#58a6ff] uppercase tracking-widest">
          Shopify Analytics
        </span>
        <h1 className="text-4xl sm:text-5xl font-bold text-white leading-tight mb-5">
          Stop Losing Sales at{" "}
          <span className="text-[#58a6ff]">Checkout</span>
        </h1>
        <p className="text-lg text-[#8b949e] mb-8 max-w-xl mx-auto">
          FormTrace embeds a lightweight script into your Shopify store and shows you exactly which checkout fields cause customers to leave — with field-level heatmaps and drop-off funnels.
        </p>
        <a
          href={checkoutUrl}
          className="inline-block bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold px-8 py-3 rounded-lg transition-colors text-base"
        >
          Start Free Trial — $19/mo
        </a>
        <p className="mt-3 text-xs text-[#484f58]">No credit card required for 14-day trial. Cancel anytime.</p>
        <div className="mt-14 grid grid-cols-3 gap-6 text-center">
          {[
            ["Field-Level Heatmaps", "See which fields get the most hesitation and rage-clicks"],
            ["Drop-off Funnels", "Visualize step-by-step where customers exit your checkout"],
            ["Real-Time Alerts", "Get notified when abandonment spikes above your threshold"]
          ].map(([title, desc]) => (
            <div key={title} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="text-[#58a6ff] font-semibold text-sm mb-2">{title}</div>
              <div className="text-[#8b949e] text-xs leading-relaxed">{desc}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section className="max-w-sm mx-auto px-6 pb-20">
        <h2 className="text-2xl font-bold text-white text-center mb-8">Simple Pricing</h2>
        <div className="bg-[#161b22] border border-[#58a6ff] rounded-2xl p-8 text-center shadow-lg shadow-[#58a6ff]/10">
          <div className="text-[#58a6ff] font-semibold text-sm uppercase tracking-widest mb-2">Growth</div>
          <div className="text-5xl font-bold text-white mb-1">$19</div>
          <div className="text-[#8b949e] text-sm mb-6">/month per store</div>
          <ul className="text-left space-y-3 mb-8">
            {[
              "Unlimited form event tracking",
              "Field-level heatmaps",
              "Checkout funnel analytics",
              "Real-time abandonment alerts",
              "1-click Shopify script install",
              "Email support"
            ].map((f) => (
              <li key={f} className="flex items-center gap-2 text-sm text-[#c9d1d9]">
                <span className="text-[#58a6ff] font-bold">✓</span> {f}
              </li>
            ))}
          </ul>
          <a
            href={checkoutUrl}
            className="block w-full bg-[#58a6ff] hover:bg-[#79b8ff] text-[#0d1117] font-semibold py-3 rounded-lg transition-colors text-sm"
          >
            Get Started
          </a>
        </div>
      </section>

      {/* FAQ */}
      <section className="max-w-2xl mx-auto px-6 pb-24">
        <h2 className="text-2xl font-bold text-white text-center mb-8">FAQ</h2>
        <div className="space-y-4">
          {[
            [
              "How does FormTrace integrate with Shopify?",
              "After subscribing, you get a one-line script tag to paste into your Shopify theme. No app store approval needed — it starts tracking immediately."
            ],
            [
              "Will it slow down my checkout page?",
              "No. The tracking script is under 4 KB, loads asynchronously, and has zero impact on your Core Web Vitals or checkout conversion speed."
            ],
            [
              "Is customer data stored securely?",
              "FormTrace only captures interaction metadata (focus, blur, time-on-field). No PII, payment data, or passwords are ever collected or stored."
            ]
          ].map(([q, a]) => (
            <div key={q} className="bg-[#161b22] border border-[#30363d] rounded-xl p-5">
              <div className="font-semibold text-white text-sm mb-2">{q}</div>
              <div className="text-[#8b949e] text-sm leading-relaxed">{a}</div>
            </div>
          ))}
        </div>
      </section>

      <footer className="border-t border-[#21262d] text-center py-6 text-xs text-[#484f58]">
        © {new Date().getFullYear()} FormTrace. All rights reserved.
      </footer>
    </main>
  );
}
