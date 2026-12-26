import { NextResponse } from "next/server";
import { z } from "zod";

const demoSchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your name.").max(120),
  email: z.string().trim().email("Please enter a valid work email.").max(190),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  organisationName: z.string().trim().min(2, "Please enter your care agency name.").max(160),
  staffBand: z.enum(["1-25", "26-75", "76-150", "150+"]),
  notes: z.string().trim().max(1500).optional().or(z.literal("")),
});

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const parsed = demoSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: "Please check the highlighted fields.", fieldErrors: parsed.error.flatten().fieldErrors },
        { status: 400 },
      );
    }

    const data = parsed.data;

    // Optional Resend email forwarding when configured in production
    const resendKey = process.env.RESEND_API_KEY;
    const notifyTo = process.env.DEMO_NOTIFY_EMAIL;
    const emailFrom = process.env.EMAIL_FROM || "EnCare <notifications@myencare.com>";

    if (resendKey && notifyTo) {
      await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: emailFrom,
          to: [notifyTo],
          reply_to: data.email,
          subject: `New EnCare Demo Request — ${data.organisationName}`,
          text: [
            `Name: ${data.fullName}`,
            `Email: ${data.email}`,
            `Phone: ${data.phone || "Not provided"}`,
            `Organisation: ${data.organisationName}`,
            `Staff Size: ${data.staffBand}`,
            "",
            `Notes: ${data.notes || "None"}`,
          ].join("\n"),
        }),
      }).catch(() => {
        // Don't fail the user's request if email forwarding is temporarily unreachable
      });
    }

    return NextResponse.json({ ok: true }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }
}
