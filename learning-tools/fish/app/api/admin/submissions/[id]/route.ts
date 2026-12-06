import { requireReviewerApi, requestReviewerId, resources } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const denied = requireReviewerApi(request);
  if (denied) return denied;
  const { id } = await context.params;
  const { action } = (await request.json()) as { action?: string };
  const { db } = resources();
  if (action !== "approve" && action !== "reject") {
    return Response.json({ error: "Unknown action." }, { status: 400 });
  }
  const reviewerId = requestReviewerId(request)!;
  const reviewedAt = new Date().toISOString();
  await db.prepare(
    `INSERT INTO submission_reviews (id, submission_id, reviewer_id, reviewer_name, decision, reviewed_at)
     VALUES (?, ?, ?, ?, ?, ?)
     ON CONFLICT(submission_id, reviewer_id) DO UPDATE SET
       decision = excluded.decision, reviewer_name = excluded.reviewer_name, reviewed_at = excluded.reviewed_at`,
  ).bind(crypto.randomUUID(), id, reviewerId, "Anonymous browser reviewer", action, reviewedAt).run();
  const counts = await db.prepare(
    `SELECT
       SUM(CASE WHEN decision = 'approve' THEN 1 ELSE 0 END) AS approvals,
       SUM(CASE WHEN decision = 'reject' THEN 1 ELSE 0 END) AS rejections
     FROM submission_reviews WHERE submission_id = ?`,
  ).bind(id).first<{ approvals: number; rejections: number }>();
  const status = (counts?.approvals || 0) >= 2 ? "approved" : (counts?.rejections || 0) >= 2 ? "rejected" : "pending";
  await db.prepare("UPDATE submissions SET status = ?, reviewed_at = ?, reviewer_email = ? WHERE id = ?")
    .bind(status, status === "pending" ? null : reviewedAt, null, id).run();
  return Response.json({ ok: true, status, approvals: counts?.approvals || 0, rejections: counts?.rejections || 0 });
}
