import { NextRequest, NextResponse } from "next/server";
import { ContactFormValues, validateContactForm } from "@/lib/validation";

const RATE_LIMIT_WINDOW_MS = 60_000;
const MAX_REQUESTS_PER_WINDOW = 5;
const rateLimitStore = new Map<string, { count: number; resetAt: number }>();

function isRateLimited(ip: string): boolean {
  const now = Date.now();
  const entry = rateLimitStore.get(ip);

  if (!entry || now > entry.resetAt) {
    rateLimitStore.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }

  if (entry.count >= MAX_REQUESTS_PER_WINDOW) {
    return true;
  }

  entry.count += 1;
  return false;
}

export async function POST(request: NextRequest) {
  try {
    const clientIp =
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";

    if (isRateLimited(clientIp)) {
      return NextResponse.json(
        {
          ok: false,
          message: "Too many messages sent recently. Please wait a minute and try again.",
        },
        { status: 429 }
      );
    }

    const body = (await request.json()) as Partial<ContactFormValues>;

    // Honeypot check: quietly accept bot submissions without forwarding
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        message: "Thank you for reaching out!",
      });
    }

    const validation = validateContactForm(body);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted form fields.",
          errors: validation.errors,
        },
        { status: 400 }
      );
    }

    const { name, email, subject, message } = validation.sanitized;

    // Optional Resend email delivery (server-side secret only)
    const resendApiKey = process.env.RESEND_API_KEY;
    const contactToEmail = process.env.CONTACT_TO_EMAIL || "harireddu2003@gmail.com";
    const contactFromEmail =
      process.env.CONTACT_FROM_EMAIL || "Portfolio Contact <onboarding@resend.dev>";

    if (resendApiKey) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: contactFromEmail,
          to: [contactToEmail],
          reply_to: email,
          subject: `[Portfolio] ${subject}`,
          text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\nMessage:\n${message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email service could not deliver right now. Please reach out directly at harireddu2003@gmail.com.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been delivered successfully.",
      });
    }

    // Optional webhook forwarding (e.g., Formspree / Slack / Discord)
    const webhookUrl = process.env.CONTACT_WEBHOOK_URL;
    if (webhookUrl) {
      const webhookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          subject,
          message,
          submittedAt: new Date().toISOString(),
        }),
      });

      if (!webhookRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Message relay returned an error. Please email harireddu2003@gmail.com directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been sent successfully.",
      });
    }

    // Safe fallback when external mail keys are not yet configured in environment
    console.info("[Portfolio Contact Submission]", {
      name,
      email,
      subject,
      receivedAt: new Date().toISOString(),
    });

    return NextResponse.json({
      ok: true,
      message:
        "Message received and validated! (Tip: add RESEND_API_KEY in Vercel env vars for automatic email forwarding, or email harireddu2003@gmail.com directly.)",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Invalid request payload. Please try again.",
      },
      { status: 400 }
    );
  }
}
