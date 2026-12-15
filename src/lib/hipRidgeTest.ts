// Server-only pilot: forward ONLY an explicitly marked fictional test lead.
import { createHash } from "node:crypto";

type Lead = { name: string; phone: string; message: string };
type Result = "skipped" | "accepted" | "failed";
export function testSubmissionId(captcha: string, lead: Lead): string {
  const h = createHash("sha256").update(JSON.stringify([captcha, lead.name, lead.phone, lead.message])).digest("hex");
  return `${h.slice(0,8)}-${h.slice(8,12)}-4${h.slice(13,16)}-8${h.slice(17,20)}-${h.slice(20,32)}`;
}

export async function forwardHipRidgeTest(lead: Lead, captcha: string): Promise<Result> {
  const phone = lead.phone.replace(/[^0-9]/g, "");
  if (lead.name !== "Test Hip Ridge" || phone !== "9405550100" || lead.message !== "HIP-RIDGE-CONNECTION-TEST") return "skipped";
  const endpoint = process.env.HIP_RIDGE_TEST_ENDPOINT;
  const token = process.env.HIP_RIDGE_TEST_TOKEN;
  if (!endpoint || !token) return "skipped";
  try {
    const url = new URL(endpoint);
    if (url.protocol !== "https:" || url.username || url.password || url.search || url.hash ||
        url.hostname !== "98ad8632-98b2-4485-a783-236167a2fda2.sandbox.floot.app" ||
        url.pathname !== "/_api/website-test-intake") return "failed";
    const submissionId = testSubmissionId(captcha, lead);
    const res = await fetch(url, {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ submissionId, name: lead.name, phone, message: lead.message }),
      signal: AbortSignal.timeout(4000),
      redirect: "error",
    });
    if (!res.ok) return "failed";
    const result = await res.json() as { accepted?: boolean; id?: string };
    return result.accepted === true && result.id === `webtest-${submissionId}` ? "accepted" : "failed";
  } catch {
    return "failed";
  }
}
