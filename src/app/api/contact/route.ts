import { NextResponse } from "next/server";
import { PROFILE } from "@/content/profile";

interface ContactPayload {
  name?: string;
  email?: string;
  message?: string;
  website?: string; // honeypot
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Silent honeypot spam check
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({ ok: true, delivered: false, spamIgnored: true });
    }

    const name = (body.name || "").trim();
    const email = (body.email || "").trim();
    const message = (body.message || "").trim();

    if (name.length < 2 || name.length > 120) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (at least 2 characters)." },
        { status: 400 }
      );
    }

    if (!EMAIL_REGEX.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (message.length < 10 || message.length > 3000) {
      return NextResponse.json(
        { ok: false, error: "Please share a brief message (10–3000 characters)." },
        { status: 400 }
      );
    }

    // Optional Resend integration when configured in deployment environment
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactTo = process.env.CONTACT_TO_EMAIL || PROFILE.email;
    const contactFrom =
      process.env.CONTACT_FROM_EMAIL || "Still Climbing <onboarding@resend.dev>";

    if (resendApiKey) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFrom,
          to: [contactTo],
          reply_to: email,
          subject: `[STILL CLIMBING] Message from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
        }),
      });

      if (!res.ok) {
        return NextResponse.json(
          {
            ok: false,
            error:
              "Email delivery service returned an error. Please use the direct email link below.",
            fallbackEmail: PROFILE.email,
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        delivered: true,
        message: "Your note has been delivered directly to Shivam.",
      });
    }

    // Honest response when no email delivery provider is configured yet
    return NextResponse.json(
      {
        ok: false,
        deliveryUnconfigured: true,
        error:
          "Automated email delivery is not configured in this environment yet. Your message was validated — click below to send it directly via your email client.",
        fallbackEmail: PROFILE.email,
        mailtoUrl: `mailto:${PROFILE.email}?subject=${encodeURIComponent(
          `Hello Shivam — via STILL CLIMBING (${name})`
        )}&body=${encodeURIComponent(
          `${message}\n\n— ${name} (${email})`
        )}`,
      },
      { status: 503 }
    );
  } catch {
    return NextResponse.json(
      {
        ok: false,
        error: "Invalid request payload. Please try again or email directly.",
        fallbackEmail: PROFILE.email,
      },
      { status: 400 }
    );
  }
}
