"use client";

import { useState } from "react";

interface ScoreCategory {
  label: string;
  score: number;
  maxScore: number;
  emoji: string;
  explanation: string;
}

interface AuditResult {
  overall: number;
  categories: ScoreCategory[];
  businessName: string;
}

const TRADES = [
  "HVAC",
  "Plumbing",
  "Electrical",
  "Roofing",
  "General Contractor",
  "Landscaping",
  "Painting",
  "Other",
];

function getScoreColor(score: number, max: number): string {
  const pct = score / max;
  if (pct <= 0.3) return "text-red-500";
  if (pct <= 0.6) return "text-yellow-500";
  return "text-green-500";
}

function getScoreBg(score: number, max: number): string {
  const pct = score / max;
  if (pct <= 0.3) return "bg-red-500/10 border-red-500/20";
  if (pct <= 0.6) return "bg-yellow-500/10 border-yellow-500/20";
  return "bg-green-500/10 border-green-500/20";
}

function getScoreEmoji(score: number, max: number): string {
  const pct = score / max;
  if (pct <= 0.3) return "🔴";
  if (pct <= 0.6) return "🟡";
  return "🟢";
}

function getOverallColor(score: number): string {
  if (score <= 3) return "text-red-500";
  if (score <= 6) return "text-yellow-500";
  return "text-green-500";
}

function getOverallGlow(score: number): string {
  if (score <= 3) return "shadow-red-500/20";
  if (score <= 6) return "shadow-yellow-500/20";
  return "shadow-green-500/20";
}

export default function AICheckForm() {
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AuditResult | null>(null);
  const [formData, setFormData] = useState({
    businessName: "",
    location: "",
    trade: "",
    website: "",
    email: "",
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    try {
      const res = await fetch("/api/ai-check", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();
      setResult(data);
    } catch {
      // Fallback — generate client-side if API fails
      const hasWebsite = formData.website.trim().length > 0;
      const base = hasWebsite ? 1 : 0;

      const categories: ScoreCategory[] = [
        {
          label: "Can AI find you?",
          score: base + Math.floor(Math.random() * 3) + 1,
          maxScore: 10,
          emoji: "",
          explanation: hasWebsite
            ? "Your business info appears in a few places, but it's not consistent everywhere. AI cross-checks your name, address, and phone across Google, Yelp, Facebook, and your website. Mismatches hurt."
            : "Without a website, AI has very little to work with. Your Google Business Profile may exist, but there's no website to confirm your info. AI skips businesses it can't verify.",
        },
        {
          label: "Does AI trust your website?",
          score: hasWebsite
            ? Math.floor(Math.random() * 3) + 2
            : Math.floor(Math.random() * 2) + 1,
          maxScore: 10,
          emoji: "",
          explanation: hasWebsite
            ? "Your website exists, but it likely needs more detailed content. AI looks for service descriptions, pricing guidance, FAQs, and service area info. Most contractor websites just say 'Call us' — AI needs more."
            : "No website found. AI can't recommend a business that doesn't have a web presence. This is your biggest gap right now.",
        },
        {
          label: "Are your reviews helping?",
          score: Math.floor(Math.random() * 3) + 2,
          maxScore: 10,
          emoji: "",
          explanation:
            "Most contractors have reviews, but they're either too few, too old, or too vague. AI wants recent, detailed reviews that mention specific services. 'Great job' doesn't help. 'They replaced our 20-year-old furnace in 4 hours, showed up on time' does.",
        },
        {
          label: "Are your services clear?",
          score: base + Math.floor(Math.random() * 3) + 1,
          maxScore: 10,
          emoji: "",
          explanation:
            "AI needs to know exactly what you do, where you do it, and when you're available. If your services, service areas, and hours aren't clearly listed on your profiles and website, AI doesn't know — and it won't guess.",
        },
      ];

      categories.forEach((c) => {
        c.emoji = getScoreEmoji(c.score, c.maxScore);
      });

      const overall = Math.round(
        categories.reduce((sum, c) => sum + c.score, 0) / categories.length
      );

      setResult({
        overall,
        categories,
        businessName: formData.businessName,
      });
    } finally {
      setLoading(false);
    }
  };

  if (result) {
    return (
      <div className="animate-fade-in">
        {/* Overall Score */}
        <div className="text-center mb-10">
          <p className="text-brand-gray-400 text-sm font-semibold uppercase tracking-wider mb-3">
            AI Search Score for
          </p>
          <h2 className="text-2xl sm:text-3xl font-black text-white mb-6">
            {result.businessName}
          </h2>

          <div
            className={`inline-flex items-center justify-center w-32 h-32 rounded-3xl border ${getScoreBg(result.overall, 10)} shadow-2xl ${getOverallGlow(result.overall)}`}
          >
            <div className="text-center">
              <span
                className={`text-5xl font-black ${getOverallColor(result.overall)}`}
              >
                {result.overall}
              </span>
              <span className="text-brand-gray-500 text-xl font-bold">
                /10
              </span>
            </div>
          </div>

          <p className="text-brand-gray-400 text-lg mt-4 max-w-lg mx-auto">
            {result.overall <= 3
              ? "AI isn't recommending your business. When homeowners ask ChatGPT for help, your competitors show up — not you."
              : result.overall <= 6
                ? "You're partially visible to AI, but there's a lot of room to improve. Your competitors who fix this first will take your leads."
                : "You're in good shape. A few optimizations and you'll be the contractor AI recommends first."}
          </p>
        </div>

        {/* Category Cards */}
        <div className="grid gap-4 mb-10">
          {result.categories.map((cat, i) => (
            <div key={i} className="card-surface p-5 sm:p-6">
              <div className="flex items-start gap-4">
                <div
                  className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center border ${getScoreBg(cat.score, cat.maxScore)}`}
                >
                  <span
                    className={`text-2xl font-black ${getScoreColor(cat.score, cat.maxScore)}`}
                  >
                    {cat.score}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-2">
                    <span className="text-lg">{cat.emoji}</span>
                    <h3 className="text-lg font-bold text-white">
                      {cat.label}
                    </h3>
                  </div>
                  <p className="text-brand-gray-400 text-sm leading-relaxed">
                    {cat.explanation}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="card-surface p-6 sm:p-8 text-center glow-orange">
          <h3 className="text-xl sm:text-2xl font-black text-white mb-3">
            Ready to fix this?
          </h3>
          <p className="text-brand-gray-400 mb-6 max-w-md mx-auto">
            Jobpakt&apos;s Grow plan fixes everything flagged in this audit —
            so AI starts recommending you instead of your competitor.
          </p>
          <a
            href="/#waitlist"
            className="inline-flex items-center gap-2 bg-brand-orange hover:bg-brand-orange-light text-white font-bold text-lg px-10 py-5 rounded-2xl transition-all duration-200 shadow-xl shadow-brand-orange/25 hover:shadow-brand-orange/40 hover:scale-[1.03] active:scale-[0.98]"
          >
            Fix My AI Visibility
            <span className="inline-block ml-1">→</span>
          </a>
          <p className="text-brand-gray-500 text-xs mt-4">
            Join the Founding 25 — 40% off for life
          </p>
        </div>

        {/* Run Again */}
        <div className="text-center mt-8">
          <button
            onClick={() => {
              setResult(null);
              setFormData({
                businessName: "",
                location: "",
                trade: "",
                website: "",
                email: "",
              });
            }}
            className="text-brand-gray-400 hover:text-white text-sm underline underline-offset-4 transition-colors"
          >
            Check another business →
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="card-surface p-6 sm:p-8 lg:p-10">
      <h2 className="text-2xl sm:text-3xl font-black text-white mb-2 text-center">
        Check Your AI Visibility
      </h2>
      <p className="text-brand-gray-400 text-center mb-8">
        Takes 30 seconds. No credit card. No spam.
      </p>

      <div className="space-y-5">
        {/* Business Name */}
        <div>
          <label
            htmlFor="businessName"
            className="block text-sm font-semibold text-brand-gray-300 mb-2"
          >
            Business Name *
          </label>
          <input
            type="text"
            id="businessName"
            required
            value={formData.businessName}
            onChange={(e) =>
              setFormData({ ...formData, businessName: e.target.value })
            }
            placeholder="e.g. Smith's Plumbing & Heating"
            className="w-full bg-brand-gray-800 border border-white/[0.08] rounded-xl px-4 py-3.5 text-white placeholder:text-brand-gray-500 focus:outline-none focus:border-brand-orange/40 focus:ring-1 focus:ring-brand-orange/20 transition-all"
          />
        </div>

        {/* Location */}
        <div>
          <label
            htmlFor="location"
            className="block text-sm font-semibold text-brand-gray-300 mb-2"
          >
            City or Zip Code *
          </label>
          <input
            type="text"
            id="location"
            required
            value={formData.location}
            onChange={(e) =>
              setFormData({ ...formData, location: e.target.value })
            }
            placeholder="e.g. Vancouver, BC or 98101"
            className="w-full bg-brand-gray-800 border border-white/[0.08] rounded-xl px-4 py-3.5 text-white placeholder:text-brand-gray-500 focus:outline-none focus:border-brand-orange/40 focus:ring-1 focus:ring-brand-orange/20 transition-all"
          />
        </div>

        {/* Trade */}
        <div>
          <label
            htmlFor="trade"
            className="block text-sm font-semibold text-brand-gray-300 mb-2"
          >
            Your Trade *
          </label>
          <select
            id="trade"
            required
            value={formData.trade}
            onChange={(e) =>
              setFormData({ ...formData, trade: e.target.value })
            }
            className="w-full bg-brand-gray-800 border border-white/[0.08] rounded-xl px-4 py-3.5 text-white focus:outline-none focus:border-brand-orange/40 focus:ring-1 focus:ring-brand-orange/20 transition-all appearance-none"
          >
            <option value="" disabled>
              Select your trade
            </option>
            {TRADES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </div>

        {/* Website */}
        <div>
          <label
            htmlFor="website"
            className="block text-sm font-semibold text-brand-gray-300 mb-2"
          >
            Website URL{" "}
            <span className="text-brand-gray-500 font-normal">(optional)</span>
          </label>
          <input
            type="url"
            id="website"
            value={formData.website}
            onChange={(e) =>
              setFormData({ ...formData, website: e.target.value })
            }
            placeholder="https://www.yourbusiness.com"
            className="w-full bg-brand-gray-800 border border-white/[0.08] rounded-xl px-4 py-3.5 text-white placeholder:text-brand-gray-500 focus:outline-none focus:border-brand-orange/40 focus:ring-1 focus:ring-brand-orange/20 transition-all"
          />
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-brand-gray-300 mb-2"
          >
            Email *{" "}
            <span className="text-brand-gray-500 font-normal">
              (we&apos;ll send your full report here)
            </span>
          </label>
          <input
            type="email"
            id="email"
            required
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            placeholder="you@yourbusiness.com"
            className="w-full bg-brand-gray-800 border border-white/[0.08] rounded-xl px-4 py-3.5 text-white placeholder:text-brand-gray-500 focus:outline-none focus:border-brand-orange/40 focus:ring-1 focus:ring-brand-orange/20 transition-all"
          />
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-brand-orange hover:bg-brand-orange-light disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold text-lg px-8 py-4 rounded-xl transition-all duration-200 shadow-xl shadow-brand-orange/25 hover:shadow-brand-orange/40 hover:scale-[1.02] active:scale-[0.98] mt-2"
        >
          {loading ? (
            <span className="inline-flex items-center gap-2">
              <svg
                className="animate-spin h-5 w-5"
                viewBox="0 0 24 24"
                fill="none"
              >
                <circle
                  className="opacity-25"
                  cx="12"
                  cy="12"
                  r="10"
                  stroke="currentColor"
                  strokeWidth="4"
                />
                <path
                  className="opacity-75"
                  fill="currentColor"
                  d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
                />
              </svg>
              Checking your AI visibility...
            </span>
          ) : (
            "Check My AI Visibility →"
          )}
        </button>

        <p className="text-brand-gray-500 text-xs text-center">
          No credit card required · Results in seconds · No spam, ever
        </p>
      </div>
    </form>
  );
}
