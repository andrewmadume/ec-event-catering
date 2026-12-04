type KV = {
  get(key: string): Promise<string | null>;
  put(
    key: string,
    value: string,
    options: { expirationTtl: number },
  ): Promise<void>;
};
type Env = {
  RESEND_API_KEY: string;
  QUOTE_FROM: string;
  QUOTE_TO: string;
  ALLOWED_ORIGIN: string;
  TURNSTILE_SECRET: string;
  QUOTE_RATE_LIMIT: KV;
};
const reply = (status: number, message: string, delivered = false) =>
  Response.json(
    { message, delivered },
    {
      status,
      headers: {
        "Cache-Control": "no-store",
        "X-Content-Type-Options": "nosniff",
      },
    },
  );
const labels: Record<string, string> = {
  name: "Full name",
  company: "Company",
  phone: "Phone",
  whatsapp: "WhatsApp",
  email: "Email",
  eventType: "Event type",
  date: "Event date",
  location: "Location",
  venue: "Venue",
  guests: "Guests",
  time: "Start time",
  service: "Catering service",
  package: "Package",
  menu: "Menu preferences",
  dietary: "Dietary requirements",
  instructions: "Instructions",
  additional: "Additional services",
  budget: "Budget",
};
export async function onRequestPost({
  request,
  env,
}: {
  request: Request;
  env: Env;
}): Promise<Response> {
  if (
    !env.RESEND_API_KEY ||
    !env.QUOTE_FROM ||
    !env.QUOTE_TO ||
    !env.ALLOWED_ORIGIN ||
    !env.TURNSTILE_SECRET ||
    !env.QUOTE_RATE_LIMIT
  )
    return reply(503, "Enquiry service is not configured.");
  if (request.headers.get("origin") !== env.ALLOWED_ORIGIN)
    return reply(403, "Request origin not allowed.");
  if (!request.headers.get("content-type")?.includes("application/json"))
    return reply(415, "JSON required.");
  if (Number(request.headers.get("content-length") || 0) > 20000)
    return reply(413, "Request too large.");
  let data: Record<string, unknown>;
  try {
    const raw = await request.text();
    if (raw.length > 20000) return reply(413, "Request too large.");
    data = JSON.parse(raw);
    if (!data || Array.isArray(data) || typeof data !== "object")
      throw new Error();
  } catch {
    return reply(400, "Invalid request.");
  }
  if (data.website || data.consent !== true)
    return reply(400, "Consent and valid form required.");
  const elapsed = Date.now() - Number(data.startedAt);
  if (!Number.isFinite(elapsed) || elapsed < 2000 || elapsed > 86400000)
    return reply(400, "Please refresh and complete the form again.");
  for (const [key, value] of Object.entries(data)) {
    if (key === "startedAt" || key === "consent") continue;
    if (
      typeof value !== "string" ||
      value.length > (key === "instructions" ? 4000 : 3000)
    )
      return reply(400, "Invalid field length or type.");
  }
  const nonempty = (key: string) =>
    typeof data[key] === "string" && String(data[key]).trim().length > 0;
  if (
    !["name", "phone", "email"].every(nonempty) ||
    !/^\S+@\S+\.\S+$/.test(String(data.email)) ||
    String(data.phone).replace(/\D/g, "").length < 7
  )
    return reply(400, "Valid name, phone and email required.");
  if (!data.eventType && !nonempty("instructions"))
    return reply(400, "Message required.");
  if (data.eventType) {
    if (
      !["date", "location", "guests", "time", "service"].every(nonempty) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(String(data.date)) ||
      !Number.isFinite(Date.parse(String(data.date))) ||
      new Date(String(data.date)).toISOString().slice(0, 10) !== data.date ||
      !/^([01]\d|2[0-3]):[0-5]\d$/.test(String(data.time)) ||
      !Number.isInteger(Number(data.guests)) ||
      Number(data.guests) < 1 ||
      Number(data.guests) > 100000
    )
      return reply(400, "Valid event details required.");
  }
  const token = String(data["cf-turnstile-response"] || "");
  if (!token) return reply(400, "Please complete the verification.");
  try {
    const ip = request.headers.get("CF-Connecting-IP") || "unknown";
    const digest = await crypto.subtle.digest(
      "SHA-256",
      new TextEncoder().encode(ip),
    );
    const key = [...new Uint8Array(digest)]
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("");
    const count = Number((await env.QUOTE_RATE_LIMIT.get(key)) || 0);
    if (count >= 5)
      return reply(429, "Too many enquiries. Please try again later.");
    const verification = await fetch(
      "https://challenges.cloudflare.com/turnstile/v0/siteverify",
      {
        method: "POST",
        body: new URLSearchParams({
          secret: env.TURNSTILE_SECRET,
          response: token,
          remoteip: ip,
        }),
      },
    );
    const checked = (await verification.json()) as {
      success?: boolean;
      hostname?: string;
    };
    if (
      !verification.ok ||
      !checked.success ||
      checked.hostname !== new URL(env.ALLOWED_ORIGIN).hostname
    )
      return reply(400, "Verification failed. Please try again.");
    await env.QUOTE_RATE_LIMIT.put(key, String(count + 1), {
      expirationTtl: 3600,
    });
    const text = Object.entries(labels)
      .filter(([key]) => nonempty(key))
      .map(([key, label]) => `${label}: ${String(data[key]).trim()}`)
      .join("\n\n");
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: env.QUOTE_FROM,
        to: [env.QUOTE_TO],
        reply_to: String(data.email).trim(),
        subject: "EC Event Catering — website enquiry",
        text,
      }),
    });
    if (!response.ok) return reply(502, "Delivery could not be confirmed.");
    const result = (await response.json()) as { id?: string };
    if (!result.id) return reply(502, "Delivery could not be confirmed.");
    return reply(
      200,
      "Enquiry accepted by the email provider for delivery.",
      true,
    );
  } catch {
    return reply(502, "Delivery could not be confirmed.");
  }
}
export const onRequestGet = () => reply(405, "Use POST.");
