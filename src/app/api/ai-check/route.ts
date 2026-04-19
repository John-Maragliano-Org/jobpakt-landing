import { NextRequest, NextResponse } from "next/server";

interface AICheckRequest {
  businessName: string;
  location: string;
  trade: string;
  website: string;
  email: string;
}

interface ScoreCategory {
  label: string;
  score: number;
  maxScore: number;
  emoji: string;
  explanation: string;
}

function getEmoji(score: number, max: number): string {
  const pct = score / max;
  if (pct <= 0.3) return "🔴";
  if (pct <= 0.6) return "🟡";
  return "🟢";
}

function generateScores(data: AICheckRequest) {
  const hasWebsite = data.website.trim().length > 0;
  const websiteBonus = hasWebsite ? 1 : 0;

  // Realistic scores — most contractors score low (2-4/10 range)
  // Having a website slightly improves scores
  const findability = websiteBonus + randomInt(1, 3);
  const websiteTrust = hasWebsite ? randomInt(2, 4) : randomInt(1, 2);
  const reviews = randomInt(2, 4);
  const serviceClarity = websiteBonus + randomInt(1, 3);

  const categories: ScoreCategory[] = [
    {
      label: "Can AI find you?",
      score: Math.min(findability, 10),
      maxScore: 10,
      emoji: "",
      explanation: hasWebsite
        ? "Your business info appears in a few places, but it's not consistent everywhere. AI cross-checks your name, address, and phone across Google, Yelp, Facebook, and your website. Mismatches make AI skip you."
        : "Without a website, AI has very little to work with. Your Google Business Profile may exist, but there's no website to confirm your info. AI skips businesses it can't verify.",
    },
    {
      label: "Does AI trust your website?",
      score: Math.min(websiteTrust, 10),
      maxScore: 10,
      emoji: "",
      explanation: hasWebsite
        ? "Your website exists, but it likely needs more detailed content. AI looks for service descriptions, pricing guidance, FAQs, and service area pages. Most contractor websites just say 'Call us for a quote' — AI needs real answers."
        : "No website found. This is your biggest gap. AI can't recommend a business that doesn't have a web presence with real content about your services.",
    },
    {
      label: "Are your reviews helping?",
      score: Math.min(reviews, 10),
      maxScore: 10,
      emoji: "",
      explanation:
        "Most contractors have some reviews, but they're either too few, too old, or too vague. AI wants recent, detailed reviews that describe the actual work. 'Great service' doesn't help. 'They replaced our 20-year-old furnace in 4 hours, on time, and cleaned up after' does.",
    },
    {
      label: "Are your services clear?",
      score: Math.min(serviceClarity, 10),
      maxScore: 10,
      emoji: "",
      explanation:
        "AI needs to know exactly what you do, where you work, and when you're available. If your services, service areas, and hours aren't clearly listed on your profiles and website, AI won't know — and it won't guess.",
    },
  ];

  // Assign emojis
  categories.forEach((c) => {
    c.emoji = getEmoji(c.score, c.maxScore);
  });

  const overall = Math.round(
    categories.reduce((sum, c) => sum + c.score, 0) / categories.length
  );

  return { overall, categories, businessName: data.businessName };
}

function randomInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

export async function POST(request: NextRequest) {
  try {
    const data: AICheckRequest = await request.json();

    // Validate required fields
    if (!data.businessName || !data.location || !data.trade || !data.email) {
      return NextResponse.json(
        { error: "Missing required fields" },
        { status: 400 }
      );
    }

    // Log the lead (console for MVP — database later)
    console.log("[AI-CHECK LEAD]", {
      timestamp: new Date().toISOString(),
      businessName: data.businessName,
      location: data.location,
      trade: data.trade,
      website: data.website || "(none)",
      email: data.email,
    });

    // Generate simulated scores
    const result = generateScores(data);

    // Small delay to make it feel like a real audit
    await new Promise((resolve) => setTimeout(resolve, 1500));

    return NextResponse.json(result);
  } catch {
    return NextResponse.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
