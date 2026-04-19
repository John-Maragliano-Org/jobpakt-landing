import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { name, email, phone, company, techs } = body;

    if (!name || !email || !company || !techs) {
      return NextResponse.json(
        { error: "All fields are required" },
        { status: 400 }
      );
    }

    const submission = {
      name,
      email,
      phone: phone || "Not provided",
      company,
      techs,
      timestamp: new Date().toISOString(),
    };

    // Log for Vercel logs
    console.log("🎉 WAITLIST SUBMISSION:", JSON.stringify(submission));

    // Send email notification to John + Shari via the Jobpakt platform external API
    // This creates a lead in the platform so it shows up in the dashboard
    const platformUrl = process.env.JOBPAKT_PLATFORM_URL;
    const platformKey = process.env.JOBPAKT_PLATFORM_API_KEY;

    if (platformUrl && platformKey) {
      try {
        await fetch(`${platformUrl}/api/external/leads`, {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "x-api-key": platformKey,
          },
          body: JSON.stringify({
            name,
            email,
            phone: phone || undefined,
            message: `Waitlist signup from jobpakt.com. Company: ${company}. Team size: ${techs}.`,
            serviceType: "Founding 25 Waitlist",
            source: "WEB",
          }),
        });
      } catch (platformErr) {
        console.error("Platform lead creation failed:", platformErr);
        // Non-blocking — still count as success for the user
      }
    }

    // Send Discord notification
    const discordWebhook = process.env.DISCORD_WAITLIST_WEBHOOK;
    if (discordWebhook) {
      try {
        await fetch(discordWebhook, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            content: `🎉 **New Founding 25 Signup!**\n**Name:** ${name}\n**Email:** ${email}\n**Phone:** ${phone || "N/A"}\n**Company:** ${company}\n**Team Size:** ${techs}\n**Time:** ${submission.timestamp}`,
          }),
        });
      } catch (discordErr) {
        console.error("Discord notification failed:", discordErr);
      }
    }

    // Send email notification via simple SMTP relay or external service
    // For now, Telegram bot notification as immediate alert
    const telegramToken = process.env.TELEGRAM_BOT_TOKEN;
    const telegramChatId = process.env.TELEGRAM_ALERT_CHAT_ID;
    if (telegramToken && telegramChatId) {
      try {
        const message = `🎉 *New Founding 25 Signup!*\n\n*Name:* ${name}\n*Email:* ${email}\n*Phone:* ${phone || "N/A"}\n*Company:* ${company}\n*Team Size:* ${techs}`;
        await fetch(
          `https://api.telegram.org/bot${telegramToken}/sendMessage`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              chat_id: telegramChatId,
              text: message,
              parse_mode: "Markdown",
            }),
          }
        );
      } catch (telegramErr) {
        console.error("Telegram notification failed:", telegramErr);
      }
    }

    return NextResponse.json(
      { success: true, message: "Added to waitlist" },
      { status: 200 }
    );
  } catch {
    return NextResponse.json(
      { error: "Invalid request" },
      { status: 400 }
    );
  }
}
