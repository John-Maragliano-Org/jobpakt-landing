import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import AICheckForm from "@/components/AICheckForm";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Can AI Find Your Business? — Free AI Search Check | JOBPAKT",
  description:
    "45% of homeowners now ask ChatGPT to find contractors. Find out if AI is recommending you — free, takes 30 seconds.",
  openGraph: {
    title: "Can AI Find Your Business? — Free AI Search Check | JOBPAKT",
    description:
      "45% of homeowners now ask ChatGPT to find contractors. Find out if AI is recommending you — free, takes 30 seconds.",
    url: "https://jobpakt.com/ai-check",
  },
};

export default function AICheckPage() {
  return (
    <main>
      <Navbar />

      {/* Hero */}
      <section className="relative min-h-[60vh] flex items-center justify-center pt-28 pb-12 overflow-hidden">
        <div className="absolute inset-0 bg-brand-dark">
          <div className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-brand-orange/[0.06] rounded-full blur-[128px]" />
          <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-brand-dark to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 gradient-divider" />
        </div>

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2.5 bg-brand-orange/10 border border-brand-orange/20 rounded-full px-5 py-2 mb-8">
            <span className="text-brand-orange text-sm font-semibold tracking-wide">
              Free — takes 30 seconds
            </span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-tight text-white leading-[1.08] mb-6">
            Can AI Find
            <br />
            <span className="text-gradient">Your Business?</span>
          </h1>

          <p className="text-lg sm:text-xl text-brand-gray-400 max-w-2xl mx-auto mb-4 leading-relaxed font-medium">
            45% of homeowners now ask ChatGPT to find a contractor.
          </p>
          <p className="text-lg sm:text-xl text-brand-gray-300 max-w-2xl mx-auto leading-relaxed">
            AI only recommends about 1 out of every 100 businesses. Find out if
            you&apos;re the one — or one of the 99 that are invisible.
          </p>

          {/* Stats */}
          <div className="mt-12 flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-14">
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-brand-orange mb-1">
                45%
              </div>
              <div className="text-brand-gray-500 text-sm">
                of homeowners use AI to find contractors
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-white/[0.06]" />
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-brand-orange mb-1">
                1.2%
              </div>
              <div className="text-brand-gray-500 text-sm">
                of businesses get recommended by AI
              </div>
            </div>
            <div className="hidden sm:block w-px h-12 bg-white/[0.06]" />
            <div className="text-center">
              <div className="text-3xl sm:text-4xl font-black text-brand-orange mb-1">
                $0
              </div>
              <div className="text-brand-gray-500 text-sm">
                cost per lead from AI recommendations
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Form / Results Section */}
      <section className="relative py-16 sm:py-24">
        <div className="absolute inset-0 bg-brand-dark" />
        <div className="relative z-10 max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
          <AICheckForm />
        </div>
      </section>

      {/* How AI Search Works — Education Section */}
      <section className="relative py-16 sm:py-24">
        <div className="absolute inset-0 bg-brand-gray-900" />
        <div className="absolute top-0 left-0 right-0 gradient-divider" />
        <div className="absolute bottom-0 left-0 right-0 gradient-divider" />

        <div className="relative z-10 max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl sm:text-4xl font-black text-white mb-4">
              How AI Search Is{" "}
              <span className="text-gradient">Changing Everything</span>
            </h2>
            <p className="text-brand-gray-400 text-lg max-w-2xl mx-auto">
              Google shows a list. AI picks a name. Different game, different
              rules.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {[
              {
                icon: "🔍",
                title: "AI doesn't show ads",
                body: "When someone asks ChatGPT for a plumber, it doesn't show them a list of ads. It recommends one or two businesses by name. If you're not set up right, you're not in the conversation.",
              },
              {
                icon: "⭐",
                title: "Your reviews matter more than ever",
                body: "AI reads your actual reviews — not just the star rating, the words. Detailed reviews about real jobs carry way more weight than a generic \"great service.\"",
              },
              {
                icon: "🌐",
                title: "Your website needs to answer questions",
                body: "AI pulls answers from websites that explain what you do, where you do it, and how much it costs. If your website just says \"Call us,\" AI has nothing to work with.",
              },
              {
                icon: "📍",
                title: "Consistency is everything",
                body: "Same name, same address, same phone number — everywhere. Google, Yelp, Facebook, your website. AI cross-checks, and if things don't match, it moves on to someone else.",
              },
            ].map((item, i) => (
              <div key={i} className="card-surface p-6 sm:p-8">
                <div className="text-3xl mb-4">{item.icon}</div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {item.title}
                </h3>
                <p className="text-brand-gray-400 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Source Citation */}
      <section className="relative py-8">
        <div className="absolute inset-0 bg-brand-dark" />
        <div className="relative z-10 max-w-3xl mx-auto px-4 text-center">
          <p className="text-brand-gray-500 text-xs">
            Sources: BrightLocal 2026 Local Consumer Review Survey · SOCi
            analysis of 350,000+ business locations · Industry lead cost data
          </p>
        </div>
      </section>

      <Footer />
    </main>
  );
}
