import { requireReviewerApi, requestReviewerId, resources } from "@/lib/server";

export const dynamic = "force-dynamic";

export async function GET(request: Request) {
  const denied = requireReviewerApi(request);
  if (denied) return denied;
  const { db } = resources();
  const reviewerId = requestReviewerId(request)!;
  const result = await db
    .prepare(
      `SELECT id, original_filename, content_type, byte_size, scientific_name, common_name,
              family, group_number, group_title, submitter_name, submitted_at, status,
              (SELECT COUNT(*) FROM submission_reviews r WHERE r.submission_id = submissions.id AND r.decision = 'approve') AS approve_count,
              (SELECT COUNT(*) FROM submission_reviews r WHERE r.submission_id = submissions.id AND r.decision = 'reject') AS reject_count,
              (SELECT decision FROM submission_reviews r WHERE r.submission_id = submissions.id AND r.reviewer_id = ?) AS my_vote
       FROM submissions ORDER BY
         CASE status WHEN 'pending' THEN 0 WHEN 'approved' THEN 1 ELSE 2 END,
         submitted_at DESC`,
    ).bind(reviewerId)
    .all();
  return Response.json({ submissions: result.results });
}
