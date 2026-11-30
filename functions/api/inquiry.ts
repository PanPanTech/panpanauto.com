import {
  parseInquiry,
  toUnifiedPayload,
  unifiedInquiryEndpoint,
  type InquiryInput,
} from "../../lib/inquiry";
import { site } from "../../lib/site";

const deliveryError = `The inquiry could not be delivered. Please try again, email ${site.email}, or call ${site.phoneDisplay}.`;

interface InquiryEnv {
  // Optional extra copy (raw record) to another receiver. The unified
  // PanPanTech inquiry service is always the primary destination.
  INQUIRY_WEBHOOK_URL?: string;
}

function webhookUrl(value: string | undefined) {
  const trimmed = value?.trim();
  if (!trimmed) return null;
  try {
    const url = new URL(trimmed);
    if (url.protocol !== "https:" && url.protocol !== "http:") return null;
    return url;
  } catch {
    return null;
  }
}

function json(
  body: { ok: boolean; errors?: string[] },
  status = 200,
  headers?: HeadersInit,
) {
  return Response.json(body, { status, headers });
}

// Pages maps functions/api/inquiry.ts to /api/inquiry and /api/inquiry/.
export async function onRequest(context: {
  request: Request;
  env: InquiryEnv;
  waitUntil?: (promise: Promise<unknown>) => void;
}): Promise<Response> {
  if (context.request.method !== "POST") {
    return json({ ok: false, errors: ["Send the inquiry with POST."] }, 405, { allow: "POST" });
  }
  return postInquiry(context);
}

async function postInquiry(context: {
  request: Request;
  env: InquiryEnv;
  waitUntil?: (promise: Promise<unknown>) => void;
}): Promise<Response> {
  let body: InquiryInput;
  try {
    body = (await context.request.json()) as InquiryInput;
  } catch {
    return json({ ok: false, errors: ["Send the inquiry as JSON."] }, 400);
  }

  const parsed = parseInquiry(body);
  if (!parsed.ok) {
    return json({ ok: false, errors: parsed.errors }, 400);
  }
  if ("honeypot" in parsed) {
    return json({ ok: true });
  }

  const record = parsed.record;
  const payload = toUnifiedPayload(record, context.request.headers.get("referer") ?? "");

  // Optional extra copy. Best effort: it never decides success.
  const extra = webhookUrl(context.env.INQUIRY_WEBHOOK_URL);
  if (extra) {
    const copy = fetch(extra, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify(record),
      signal: AbortSignal.timeout(8000),
    })
      .then((response) => {
        if (!response.ok) console.error("inquiry.webhook_failed", { status: response.status });
      })
      .catch((error) => {
        console.error("inquiry.webhook_error", error instanceof Error ? error.message : "unknown");
      });
    if (context.waitUntil) context.waitUntil(copy);
    else await copy;
  }

  // Server-to-server call without an Origin header; the unified service
  // accepts that and stores the lead in Zoho CRM + Feishu.
  try {
    const response = await fetch(unifiedInquiryEndpoint, {
      method: "POST",
      headers: { "content-type": "application/json", accept: "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(15000),
    });
    let result: { ok?: boolean; sync_status?: string; error?: string } = {};
    try {
      result = (await response.json()) as typeof result;
    } catch {
      // non-JSON reply counts as failure below
    }
    if (!response.ok || result.ok !== true) {
      console.error("inquiry.unified_failed", {
        status: response.status,
        error: result.error ?? "unknown",
      });
      return json({ ok: false, errors: [deliveryError] }, 502);
    }
    console.info("inquiry.unified_ok", { sync_status: result.sync_status ?? "unknown" });
  } catch (error) {
    console.error("inquiry.unified_error", error instanceof Error ? error.message : "unknown");
    return json({ ok: false, errors: [deliveryError] }, 502);
  }

  return json({ ok: true });
}
