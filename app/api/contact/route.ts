import { NextResponse } from "next/server";
import { contactSchema } from "@/lib/contact";

// Contact form endpoint. Validates server-side with the same schema as the
// client. IMPORTANT: never log the submission body — it contains personal data.
export async function POST(request: Request) {
  let payload: unknown;
  try {
    payload = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "invalid_json" }, { status: 400 });
  }

  const parsed = contactSchema.safeParse(payload);
  if (!parsed.success) {
    // Return field errors, but do not echo submitted values.
    return NextResponse.json(
      { ok: false, error: "validation", issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  // TODO: confirm — wire this to Kingstar's real destination (CRM, ticketing,
  // or a compliance-approved inbox). Do not log PII. For now we accept and ack.
  // e.g. await sendToInbox(parsed.data)

  return NextResponse.json({ ok: true }, { status: 200 });
}
