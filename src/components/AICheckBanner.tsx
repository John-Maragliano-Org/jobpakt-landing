export default function AICheckBanner() {
  return (
    <section className="relative py-16 sm:py-20">
      <div className="absolute inset-0 bg-brand-dark" />
      <div className="absolute top-0 left-0 right-0 gradient-divider" />
      <div className="absolute bottom-0 left-0 right-0 gradient-divider" />

      <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="card-surface p-8 sm:p-10 lg:p-12 text-center glow-orange relative overflow-hidden">
          {/* Subtle background glow */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-brand-orange/[0.04] rounded-full blur-[80px]" />

          <div className="relative z-10">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-brand-orange/10 border border-brand-orange/20 rounded-full px-4 py-1.5 mb-6">
              <span className="text-brand-orange text-xs font-semibold uppercase tracking-wider">
                New — Free Tool
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl md:text-4xl font-black text-white mb-4 leading-tight">
              Is AI recommending your competitors
              <br className="hidden sm:block" />
              <span className="text-gradient"> instead of you?</span>
            </h2>

            <p className="text-brand-gray-400 text-lg max-w-2xl mx-auto mb-8 leading-relaxed">
              45% of homeowners now use AI to find contractors. Only 1% of
              businesses show up. Check where you stand — free, takes 30
              seconds.
            </p>

            <a
              href="/ai-check"
              className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-light text-white font-bold text-lg px-10 py-5 rounded-2xl transition-all duration-200 shadow-xl shadow-brand-orange/25 hover:shadow-brand-orange/40 hover:scale-[1.03] active:scale-[0.98]"
            >
              Check Your AI Visibility — Free
              <span className="inline-block ml-1">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
